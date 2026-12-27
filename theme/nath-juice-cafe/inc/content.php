<?php
/** "Menu Items" and "Reviews" in wp-admin. */

defined( 'ABSPATH' ) || exit;

/** Menu categories: the slug decides which section an item appears in. */
function njc_categories() {
	return array(
		'juice'    => 'Fresh Juices',
		'shake'    => 'Milkshakes',
		'smoothie' => 'Smoothies',
		'cafe'     => 'Cafe Specials',
	);
}

/** Fields of each content type: key => array( label, input type ). */
function njc_meta_fields( $type ) {
	if ( 'njc_review' === $type ) {
		return array(
			'rating' => array( 'Stars (1 to 5)', 'number' ),
			'text'   => array( 'What they said', 'textarea' ),
			'source' => array( 'Where it is from, e.g. Google review', 'text' ),
		);
	}
	return array(
		'price'       => array( 'Price in rupees', 'number' ),
		'category'    => array( 'Category', 'category' ),
		'description' => array( 'Description', 'textarea' ),
		'best_seller' => array( 'Show in "Our Best Sellers"', 'checkbox' ),
		'tag'         => array( 'Small label on the photo, e.g. Seasonal (optional)', 'text' ),
		'name_mr'     => array( 'Name in Marathi (optional, not shown yet)', 'text' ),
		'accent'      => array( 'Colour used when there is no photo', 'color' ),
	);
}

add_action(
	'init',
	function () {
		$common = array(
			'public'          => false, // items appear on the home page only, not on pages of their own
			'show_ui'         => true,
			'capability_type' => 'post',
			'map_meta_cap'    => true,
			'menu_position'   => 5,
		);
		register_post_type(
			'njc_item',
			$common + array(
				'labels'    => array(
					'name'               => 'Menu Items',
					'singular_name'      => 'Menu Item',
					'add_new_item'       => 'Add Menu Item',
					'edit_item'          => 'Edit Menu Item',
					'search_items'       => 'Search Menu Items',
					'not_found'          => 'No menu items yet.',
					'featured_image'     => 'Photo',
					'set_featured_image' => 'Choose a photo (4:3 looks best)',
				),
				'menu_icon' => 'dashicons-food',
				'supports'  => array( 'title', 'thumbnail', 'page-attributes' ),
			)
		);
		register_post_type(
			'njc_review',
			$common + array(
				'labels'    => array(
					'name'          => 'Reviews',
					'singular_name' => 'Review',
					'add_new_item'  => 'Add Review (title = customer name)',
					'edit_item'     => 'Edit Review',
					'not_found'     => 'No reviews yet. The Reviews section appears once you publish one.',
				),
				'menu_icon' => 'dashicons-star-filled',
				'supports'  => array( 'title', 'page-attributes' ),
			)
		);
	}
);

add_action(
	'add_meta_boxes',
	function () {
		foreach ( array( 'njc_item', 'njc_review' ) as $type ) {
			add_meta_box( 'njc_details', 'Details', 'njc_meta_box', $type, 'normal', 'high' );
		}
	}
);

function njc_meta_box( $post ) {
	wp_nonce_field( 'njc_save', 'njc_nonce' );
	foreach ( njc_meta_fields( $post->post_type ) as $key => $field ) {
		list( $label, $type ) = $field;
		$id    = 'njc_' . $key;
		$value = get_post_meta( $post->ID, '_njc_' . $key, true );
		echo '<p>';
		if ( 'checkbox' === $type ) {
			printf( '<label><input type="checkbox" name="%1$s" value="1" %2$s> %3$s</label>', esc_attr( $id ), checked( $value, '1', false ), esc_html( $label ) );
		} else {
			printf( '<label for="%1$s"><strong>%2$s</strong></label><br>', esc_attr( $id ), esc_html( $label ) );
			if ( 'textarea' === $type ) {
				printf( '<textarea id="%1$s" name="%1$s" rows="3" class="widefat">%2$s</textarea>', esc_attr( $id ), esc_textarea( $value ) );
			} elseif ( 'category' === $type ) {
				printf( '<select id="%1$s" name="%1$s">', esc_attr( $id ) );
				foreach ( njc_categories() as $slug => $name ) {
					printf( '<option value="%s" %s>%s</option>', esc_attr( $slug ), selected( $value, $slug, false ), esc_html( $name ) );
				}
				echo '</select>';
			} else {
				if ( 'color' === $type && ! $value ) {
					$value = '#F57C00';
				}
				printf( '<input type="%2$s" id="%1$s" name="%1$s" value="%3$s"%4$s>', esc_attr( $id ), esc_attr( $type ), esc_attr( $value ), 'number' === $type ? ' min="0" step="1"' : ( 'text' === $type ? ' class="widefat"' : '' ) );
			}
		}
		echo '</p>';
	}
	if ( 'njc_item' === $post->post_type ) {
		echo '<p class="description">To hide an item, switch it to Draft. "Order" (in the sidebar) sets its place in the list, lowest first.</p>';
	}
}

function njc_save_meta( $post_id, $post ) {
	if ( ! isset( $_POST['njc_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['njc_nonce'] ), 'njc_save' ) ) {
		return;
	}
	if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	foreach ( njc_meta_fields( $post->post_type ) as $key => $field ) {
		$raw = isset( $_POST[ 'njc_' . $key ] ) ? wp_unslash( $_POST[ 'njc_' . $key ] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- cleaned below
		switch ( $field[1] ) {
			case 'number':
				$value = 'rating' === $key ? min( 5, max( 1, absint( $raw ) ) ) : absint( $raw );
				break;
			case 'textarea':
				$value = sanitize_textarea_field( $raw );
				break;
			case 'category':
				$value = array_key_exists( $raw, njc_categories() ) ? $raw : 'juice';
				break;
			case 'color':
				$value = sanitize_hex_color( $raw );
				break;
			case 'checkbox':
				$value = $raw ? '1' : '';
				break;
			default:
				$value = sanitize_text_field( $raw );
		}
		update_post_meta( $post_id, '_njc_' . $key, wp_slash( $value ) );
	}
}
add_action( 'save_post_njc_item', 'njc_save_meta', 10, 2 );
add_action( 'save_post_njc_review', 'njc_save_meta', 10, 2 );

/* ---------- Photo, category and price in the Menu Items list ---------- */
add_filter(
	'manage_njc_item_posts_columns',
	function ( $columns ) {
		return array(
			'cb'           => $columns['cb'],
			'njc_photo'    => 'Photo',
			'title'        => 'Item',
			'njc_category' => 'Category',
			'njc_price'    => 'Price',
			'njc_best'     => 'Best seller',
		);
	}
);
add_action(
	'manage_njc_item_posts_custom_column',
	function ( $column, $post_id ) {
		if ( 'njc_photo' === $column ) {
			$item = njc_item( get_post( $post_id ) );
			if ( $item['image'] ) {
				printf( '<img src="%s" alt="" width="64" height="48" style="object-fit:cover;border-radius:6px">', esc_url( $item['image'] ) );
			}
		} elseif ( 'njc_category' === $column ) {
			$all  = njc_categories();
			$slug = get_post_meta( $post_id, '_njc_category', true );
			echo esc_html( isset( $all[ $slug ] ) ? $all[ $slug ] : '' );
		} elseif ( 'njc_price' === $column ) {
			echo esc_html( njc_price( get_post_meta( $post_id, '_njc_price', true ) ) );
		} elseif ( 'njc_best' === $column ) {
			echo get_post_meta( $post_id, '_njc_best_seller', true ) ? '★' : '';
		}
	},
	10,
	2
);
add_action(
	'pre_get_posts',
	function ( $query ) {
		if ( is_admin() && $query->is_main_query() && 'njc_item' === $query->get( 'post_type' ) && ! $query->get( 'orderby' ) ) {
			$query->set( 'orderby', 'menu_order title' );
			$query->set( 'order', 'ASC' );
		}
	}
);
