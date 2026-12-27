<?php
/**
 * Adds the starting menu and the Credits page when the theme is first used.
 * It counts as done only once every item is really saved. If a page load is cut
 * short (slow hosting, a time limit), the next page load carries on.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'njc_first_run', 20 ); // after the menu item type is registered

/** Reads a JSON file from inc/seed. */
function njc_seed( $name ) {
	$data = json_decode( file_get_contents( get_template_directory() . "/inc/seed/$name.json" ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions -- local file
	return is_array( $data ) ? $data : array();
}

/** Only one page load at a time may add items. A lock older than a minute was left by one that was cut short. */
function njc_seed_lock() {
	global $wpdb;
	$sql = $wpdb->prepare( "INSERT IGNORE INTO `$wpdb->options` ( `option_name`, `option_value`, `autoload` ) VALUES ( 'njc_seed_lock', %s, 'off' )", time() );
	if ( $wpdb->query( $sql ) ) { // phpcs:ignore WordPress.DB -- must be atomic; prepared above
		return true;
	}
	$since = (int) $wpdb->get_var( "SELECT option_value FROM `$wpdb->options` WHERE option_name = 'njc_seed_lock'" ); // phpcs:ignore WordPress.DB
	if ( $since > time() - MINUTE_IN_SECONDS ) {
		return false;
	}
	$wpdb->delete( $wpdb->options, array( 'option_name' => 'njc_seed_lock' ) ); // phpcs:ignore WordPress.DB
	return (bool) $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
}

function njc_first_run() {
	global $wpdb;
	$state = (string) get_option( 'njc_seeded' );
	if ( '2' === $state || wp_installing() ) {
		return; // done: never overwrites or re-adds anything
	}
	if ( ! njc_seed_lock() ) {
		return;
	}

	// Items already here, in any status, by their original address
	$have = $wpdb->get_col( "SELECT post_name FROM `$wpdb->posts` WHERE post_type = 'njc_item'" ); // phpcs:ignore WordPress.DB
	$ok   = true;
	// Theme versions before this one wrote '1' before adding the items, so '1' with no items means the menu never arrived.
	if ( '1' !== $state || ! $have ) {
		foreach ( njc_seed( 'menu' ) as $i => $item ) {
			if ( in_array( $item['id'], $have, true ) ) {
				continue;
			}
			$id = wp_insert_post(
				wp_slash(
					array(
						'post_type'   => 'njc_item',
						'post_status' => 'publish',
						'post_title'  => $item['name'],
						'post_name'   => $item['id'],
						'menu_order'  => ( $i + 1 ) * 10, // gaps leave room to slot new items in between
						'meta_input'  => array(
							'_njc_price'       => $item['price'],
							'_njc_category'    => $item['category'],
							'_njc_description' => $item['description'],
							'_njc_best_seller' => $item['best_seller'] ? '1' : '',
							'_njc_tag'         => $item['tag'],
							'_njc_name_mr'     => $item['name_mr'],
							'_njc_accent'      => $item['accent'],
							'_njc_stock_photo' => $item['id'], // photo that comes with the theme
						),
					)
				)
			);
			$ok = $ok && $id;
		}
	}

	if ( ! get_page_by_path( 'credits' ) ) {
		$id = wp_insert_post(
			array(
				'post_type'   => 'page',
				'post_status' => 'publish',
				'post_title'  => 'Credits',
				'post_name'   => 'credits',
			)
		);
		$ok = $ok && $id;
	}

	if ( $ok ) {
		update_option( 'njc_seeded', '2', true );
	}
	$wpdb->delete( $wpdb->options, array( 'option_name' => 'njc_seed_lock' ) ); // phpcs:ignore WordPress.DB
}
