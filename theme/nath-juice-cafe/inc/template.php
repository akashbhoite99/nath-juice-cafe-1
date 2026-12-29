<?php
/** Helpers used by the templates. Functions named njc_the_* print safe HTML. */

defined( 'ABSPATH' ) || exit;

function njc_img( $file ) {
	return get_template_directory_uri() . '/assets/images/' . $file;
}

function njc_tel_link() {
	return 'tel:' . preg_replace( '/[^0-9+]/', '', njc_opt( 'phone' ) );
}

function njc_whatsapp_link( $message = null ) {
	if ( null === $message ) {
		$message = njc_opt( 'whatsapp_message' );
	}
	return 'https://wa.me/' . preg_replace( '/\D/', '', njc_opt( 'whatsapp' ) ) . '?text=' . rawurlencode( $message );
}

/** ₹110 */
function njc_price( $rupees ) {
	return '₹' . number_format_i18n( (int) $rupees );
}

/** Opening hours as array( array( days, time ), … ). */
function njc_hours() {
	$rows = array();
	foreach ( preg_split( '/\R/', njc_opt( 'hours' ) ) as $line ) {
		if ( trim( $line ) ) {
			$rows[] = array_map( 'trim', array_pad( explode( '|', $line, 2 ), 2, '' ) );
		}
	}
	return $rows;
}

/* ---------- content ---------- */

/** One menu item as a plain array. */
function njc_item( $post ) {
	$get   = function ( $key ) use ( $post ) {
		return get_post_meta( $post->ID, '_njc_' . $key, true );
	};
	$stock = preg_replace( '/[^a-z0-9-]/', '', (string) $get( 'stock_photo' ) );
	$photo = get_post_thumbnail_id( $post );
	$image = $photo ? wp_get_attachment_image_url( $photo, 'njc-card' ) : '';
	if ( ! $image && $stock ) {
		$image = njc_img( "menu/$stock.webp" );
	}
	return array(
		'name'        => $post->post_title,
		'price'       => $get( 'price' ),
		'category'    => $get( 'category' ),
		'description' => $get( 'description' ),
		'best_seller' => (bool) $get( 'best_seller' ),
		'tag'         => $get( 'tag' ),
		'accent'      => sanitize_hex_color( $get( 'accent' ) ) ? $get( 'accent' ) : '#F57C00',
		'stock'       => $photo ? '' : $stock,
		'image'       => $image,
	);
}

/** Every published menu item, in order (read from the database once per page). */
function njc_menu() {
	static $items = null;
	if ( null === $items ) {
		$items = array_map(
			'njc_item',
			get_posts(
				array(
					'post_type'   => 'njc_item',
					'numberposts' => -1,
					'orderby'     => 'menu_order title',
					'order'       => 'ASC',
				)
			)
		);
	}
	return $items;
}

function njc_menu_by( $key, $value ) {
	return array_filter(
		njc_menu(),
		function ( $item ) use ( $key, $value ) {
			return $item[ $key ] === $value;
		}
	);
}

function njc_reviews() {
	static $reviews = null;
	if ( null === $reviews ) {
		$reviews = get_posts(
			array(
				'post_type'   => 'njc_review',
				'numberposts' => 12,
				'orderby'     => 'menu_order date',
			)
		);
	}
	return $reviews;
}

/** Links in the header and footer. They work from every page. */
function njc_nav_links() {
	$links = array(
		'best-sellers' => 'Menu',
		'why-us'       => 'Why Us',
		'reviews'      => 'Reviews',
		'franchise'    => 'Franchise',
		'contact'      => 'Visit & Contact',
	);
	if ( ! njc_reviews() ) {
		unset( $links['reviews'] );
	}
	if ( ! njc_opt( 'franchise_title' ) ) {
		unset( $links['franchise'] );
	}
	$out = array();
	foreach ( $links as $id => $label ) {
		$out[ home_url( '/#' . $id ) ] = $label;
	}
	return $out;
}

/** The menu sections listed under "Menu" in the header; empty ones are left out. */
function njc_menu_links() {
	$out = array( home_url( '/#best-sellers' ) => njc_opt( 'best_title' ) );
	foreach ( array( 'juices' => array( 'juice' ), 'shakes' => array( 'shake', 'smoothie' ), 'cafe' => array( 'cafe' ) ) as $id => $categories ) {
		foreach ( $categories as $category ) {
			if ( njc_menu_by( 'category', $category ) ) {
				$out[ home_url( '/#' . $id ) ] = njc_opt( $id . '_title' );
			}
		}
	}
	return $out;
}

/* ---------- building blocks ---------- */

/** Styled link. $args: variant, size, class, icon, icon_after, icon_class, label_class, aria. Opens other sites in a new tab. */
function njc_the_button( $href, $label, $args = array() ) {
	$a        = $args + array(
		'variant'     => 'primary',
		'size'        => 'md',
		'class'       => '',
		'icon'        => '',
		'icon_after'  => '',
		'icon_class'  => 'size-5',
		'label_class' => '',
		'aria'        => '',
	);
	$variants = array(
		'primary'  => 'bg-saffron text-charcoal hover:bg-sunshine',
		'outline'  => 'border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream',
		'light'    => 'bg-white text-maroon hover:bg-cream',
		'whatsapp' => 'bg-[#2E7D32] text-white hover:bg-fresh-green',
	);
	$sizes    = array(
		'sm' => 'h-9 px-4 text-sm gap-1.5',
		'md' => 'h-11 px-5 text-base gap-2',
		'lg' => 'h-14 px-7 text-lg gap-2.5',
	);
	printf(
		'<a href="%1$s" class="inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none motion-reduce:hover:translate-y-0 %2$s"%3$s%4$s>%5$s<span class="%6$s">%7$s</span>%8$s</a>',
		esc_url( $href, array( 'http', 'https', 'tel' ) ),
		esc_attr( $variants[ $a['variant'] ] . ' ' . $sizes[ $a['size'] ] . ' ' . $a['class'] ),
		0 === strpos( $href, 'http' ) && 0 !== strpos( $href, home_url() ) ? ' target="_blank" rel="noopener noreferrer"' : '',
		$a['aria'] ? ' aria-label="' . esc_attr( $a['aria'] ) . '"' : '',
		$a['icon'] ? njc_icon( $a['icon'], $a['icon_class'] ) : '', // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG
		esc_attr( $a['label_class'] ),
		esc_html( $label ),
		$a['icon_after'] ? njc_icon( $a['icon_after'], $a['icon_class'] ) : '' // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG
	);
}

function njc_the_logo( $size = 'size-12', $light = false ) {
	?>
	<a href="<?php echo esc_url( home_url( '/#top' ) ); ?>" class="inline-flex shrink-0 items-center gap-2.5" aria-label="<?php echo esc_attr( njc_opt( 'name' ) . ' home' ); ?>">
		<img src="<?php echo esc_url( njc_img( 'logo.webp' ) ); ?>" alt="" width="64" height="64" class="<?php echo esc_attr( $size ); ?> drop-shadow-sm">
		<span class="leading-tight">
			<span class="block text-lg font-bold <?php echo $light ? 'text-cream' : 'text-maroon'; ?>">Nath Juice</span>
			<span class="block text-sm font-semibold <?php echo $light ? 'text-sunshine' : 'text-deep-orange-ink'; ?>">&amp; Cafe</span>
		</span>
	</a>
	<?php
}

/** Opens a home-page section with its heading. Close it with njc_section_end(). */
function njc_section_start( $id, $texts, $tone = 'cream', $aside = null ) {
	$tones = array(
		'cream'  => 'bg-cream',
		'white'  => 'bg-white',
		'maroon' => 'bg-maroon text-cream',
		'warm'   => 'bg-[linear-gradient(180deg,#FFF8E1_0%,#FFE9C4_100%)]',
	);
	$dark  = 'maroon' === $tone;
	$intro = njc_opt( $texts . '_intro' );
	?>
	<section id="<?php echo esc_attr( $id ); ?>" aria-labelledby="<?php echo esc_attr( $id ); ?>-title" class="relative z-10 py-20 md:py-28 <?php echo esc_attr( $tones[ $tone ] ); ?>">
		<div class="mx-auto w-full max-w-7xl px-5 sm:px-8">
			<div class="reveal mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
				<div class="max-w-2xl">
					<p class="mb-3 text-sm font-semibold tracking-[0.18em] uppercase <?php echo $dark ? 'text-sunshine' : 'text-deep-orange-ink'; ?>"><?php echo esc_html( njc_opt( $texts . '_eyebrow' ) ); ?></p>
					<h2 id="<?php echo esc_attr( $id ); ?>-title" class="text-3xl font-bold sm:text-4xl lg:text-5xl <?php echo $dark ? 'text-cream' : 'text-heading'; ?>"><?php echo esc_html( njc_opt( $texts . '_title' ) ); ?></h2>
					<span class="mt-5 block h-1.5 w-20 rounded-full bg-brand-gradient" aria-hidden="true"></span>
					<?php if ( $intro ) : ?>
						<p class="mt-5 text-lg <?php echo $dark ? 'text-cream/80' : 'text-charcoal/80'; ?>"><?php echo esc_html( $intro ); ?></p>
					<?php endif; ?>
				</div>
				<?php
				if ( $aside ) {
					$aside();
				}
				?>
			</div>
	<?php
}

function njc_section_end() {
	echo '</div></section>';
}

/** The 4:3 photo frame used by every menu card (a coloured placeholder without a photo). */
function njc_the_photo( $item, $frame, $photo_class, $badge = '' ) {
	echo '<div class="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream ' . esc_attr( $frame ) . '">';
	if ( $item['image'] ) {
		printf( '<img src="%s" alt="%s" width="800" height="600" loading="lazy" decoding="async" class="absolute inset-0 size-full object-cover object-center %s">', esc_url( $item['image'] ), esc_attr( $item['name'] ), esc_attr( $photo_class ) );
	} else {
		$c = $item['accent'];
		printf(
			'<div role="img" aria-label="%s" class="absolute inset-0 grid place-items-center %s" style="background:radial-gradient(circle at 30%% 25%%,#ffffffcc 0%%,transparent 45%%),linear-gradient(135deg,%s 0%%,%s 100%%)">%s</div>',
			esc_attr( $item['name'] . ' (photo coming soon)' ),
			esc_attr( $photo_class ),
			esc_attr( $c . '33' ),
			esc_attr( $c . '88' ),
			njc_icon( 'cafe' === $item['category'] ? 'plate' : 'glass', 'size-16 text-white drop-shadow-md' ) // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG
		);
	}
	if ( $badge ) {
		echo '<span class="absolute top-3 left-3 rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-cream shadow">' . esc_html( $badge ) . '</span>';
	}
	echo '</div>';
}

/** "Order" link that opens WhatsApp with the item already typed in. */
function njc_the_order_link( $item, $class ) {
	printf(
		'<a href="%s" target="_blank" rel="noopener noreferrer" aria-label="%s" class="inline-flex items-center gap-1.5 self-start text-sm font-semibold %s">%s Order</a>',
		esc_url( njc_whatsapp_link( 'Hi ' . njc_opt( 'name' ) . "! I'd like to order: " . $item['name'] ) ),
		esc_attr( 'Order ' . $item['name'] . ' on WhatsApp' ),
		esc_attr( $class ),
		njc_icon( 'whatsapp', 'size-4' ) // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG
	);
}

/** Cards: a swipeable row on phones, a grid from tablet size up. */
function njc_the_product_grid( $items, $show_best_seller = true ) {
	echo '<ul class="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4">';
	foreach ( $items as $item ) {
		$badge = $item['tag'] ? $item['tag'] : ( $show_best_seller && $item['best_seller'] ? 'Best Seller' : '' );
		?>
		<li class="reveal-sm w-[78%] shrink-0 snap-start sm:w-auto">
			<article class="group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-saffron/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
				<?php njc_the_photo( $item, 'm-3 mb-0', 'transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100', $badge ); ?>
				<div class="flex flex-1 flex-col p-5">
					<div class="flex items-start justify-between gap-3">
						<h3 class="text-lg font-semibold text-heading"><?php echo esc_html( $item['name'] ); ?></h3>
						<span class="shrink-0 rounded-full bg-sunshine/30 px-3 py-0.5 font-bold text-maroon"><?php echo esc_html( njc_price( $item['price'] ) ); ?></span>
					</div>
					<p class="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75"><?php echo esc_html( $item['description'] ); ?></p>
					<?php njc_the_order_link( $item, 'mt-4 rounded-full text-[#2E7D32] hover:text-deep-orange' ); ?>
				</div>
			</article>
		</li>
		<?php
	}
	echo '</ul>';
}
