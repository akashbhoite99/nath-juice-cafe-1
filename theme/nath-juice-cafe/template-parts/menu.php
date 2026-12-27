<?php
/** Best sellers, juices, shakes and the cafe menu. Items: wp-admin > Menu Items. */

defined( 'ABSPATH' ) || exit;

$njc_best = njc_menu_by( 'best_seller', true );
njc_section_start(
	'best-sellers',
	'best',
	'white',
	function () {
		njc_the_button(
			njc_whatsapp_link(),
			'Order on WhatsApp',
			array(
				'variant' => 'whatsapp',
				'icon'    => 'whatsapp',
				'class'   => 'self-start lg:self-auto',
			)
		);
	}
);
njc_the_product_grid( $njc_best, false );
njc_section_end();

$njc_juices = njc_menu_by( 'category', 'juice' );
if ( $njc_juices ) {
	njc_section_start( 'juices', 'juices', 'cream' );
	njc_the_product_grid( $njc_juices );
	njc_section_end();
}

$njc_groups = array_filter(
	array(
		'shake'    => njc_menu_by( 'category', 'shake' ),
		'smoothie' => njc_menu_by( 'category', 'smoothie' ),
	)
);
if ( $njc_groups ) {
	$njc_names = njc_categories();
	njc_section_start( 'shakes', 'shakes', 'warm' );
	echo '<div class="space-y-14">';
	foreach ( $njc_groups as $njc_slug => $njc_items ) {
		echo '<div><h3 class="reveal mb-6 flex items-center gap-3 text-xl font-semibold text-deep-orange-ink">' . esc_html( $njc_names[ $njc_slug ] ) . '<span class="h-px flex-1 bg-saffron/30" aria-hidden="true"></span></h3>';
		njc_the_product_grid( $njc_items );
		echo '</div>';
	}
	echo '</div>';
	njc_section_end();
}

$njc_cafe = njc_menu_by( 'category', 'cafe' );
if ( $njc_cafe ) :
	njc_section_start( 'cafe', 'cafe', 'maroon' );
	?>
	<ul class="grid gap-5 md:grid-cols-2">
		<?php foreach ( $njc_cafe as $njc_item ) : ?>
			<li class="reveal">
				<article class="group flex h-full items-stretch gap-4 rounded-card bg-cream/[0.06] p-3 ring-1 ring-cream/10 transition duration-300 hover:bg-cream/10 hover:ring-sunshine/40 motion-reduce:transition-none sm:gap-5">
					<?php njc_the_photo( $njc_item, 'w-28 shrink-0 self-center sm:w-36', 'transition duration-500 group-hover:scale-105 motion-reduce:transition-none' ); ?>
					<div class="flex min-w-0 flex-1 flex-col py-1 pr-2">
						<div class="flex items-baseline gap-3">
							<h3 class="font-semibold text-cream sm:text-lg"><?php echo esc_html( $njc_item['name'] ); ?></h3>
							<span class="hidden flex-1 border-b-2 border-dotted border-cream/25 sm:block" aria-hidden="true"></span>
							<span class="ml-auto shrink-0 font-bold text-sunshine sm:ml-0"><?php echo esc_html( njc_price( $njc_item['price'] ) ); ?></span>
						</div>
						<p class="mt-1.5 flex-1 text-sm leading-relaxed text-cream/75"><?php echo esc_html( $njc_item['description'] ); ?></p>
						<?php njc_the_order_link( $njc_item, 'mt-2 text-sunshine hover:text-cream' ); ?>
					</div>
				</article>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php
	njc_section_end();
endif;
