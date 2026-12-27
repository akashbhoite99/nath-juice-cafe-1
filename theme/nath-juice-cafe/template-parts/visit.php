<?php
defined( 'ABSPATH' ) || exit;

$njc_photo = njc_opt( 'cafe_photo' ) ? njc_opt( 'cafe_photo' ) : njc_img( 'cafe.webp' );
$njc_badge = 'grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron/15 text-deep-orange';

njc_section_start( 'visit', 'visit', 'cream' );
?>
<div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
	<div class="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
		<img src="<?php echo esc_url( $njc_photo ); ?>" alt="<?php echo esc_attr( njc_opt( 'name' ) ); ?> shop front" width="1200" height="900" loading="lazy" decoding="async" class="absolute inset-0 size-full object-cover">
	</div>

	<div class="reveal space-y-8">
		<div class="flex gap-4">
			<span class="<?php echo esc_attr( $njc_badge ); ?>"><?php echo njc_icon( 'pin', 'size-6' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
			<div>
				<h3 class="text-lg font-semibold text-heading">Find Us</h3>
				<address class="mt-1 leading-relaxed text-charcoal/80 not-italic"><?php echo esc_html( njc_opt( 'address1' ) ); ?><br><?php echo esc_html( njc_opt( 'address2' ) . ', ' . njc_opt( 'city' ) . ' ' . njc_opt( 'pincode' ) ); ?><br><?php echo esc_html( njc_opt( 'state' ) ); ?></address>
			</div>
		</div>

		<div class="flex gap-4">
			<span class="<?php echo esc_attr( $njc_badge ); ?>"><?php echo njc_icon( 'clock', 'size-6' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
			<div class="flex-1">
				<h3 class="text-lg font-semibold text-heading">Opening Hours</h3>
				<dl class="mt-1 space-y-1 text-charcoal/80">
					<?php foreach ( njc_hours() as $njc_row ) : ?>
						<div class="flex justify-between gap-4 border-b border-dashed border-saffron/25 py-1.5"><dt class="font-medium"><?php echo esc_html( $njc_row[0] ); ?></dt><dd><?php echo esc_html( $njc_row[1] ); ?></dd></div>
					<?php endforeach; ?>
				</dl>
			</div>
		</div>

		<div class="flex flex-wrap gap-3">
			<?php
			njc_the_button(
				njc_opt( 'maps_url' ),
				'Get Directions',
				array(
					'size' => 'lg',
					'icon' => 'pin',
				)
			);
			if ( njc_opt( 'reviews_url' ) ) {
				njc_the_button(
					njc_opt( 'reviews_url' ),
					'See our reviews on Google Maps',
					array(
						'size'    => 'lg',
						'variant' => 'outline',
					)
				);
			}
			?>
		</div>
	</div>
</div>
<?php
njc_section_end();
