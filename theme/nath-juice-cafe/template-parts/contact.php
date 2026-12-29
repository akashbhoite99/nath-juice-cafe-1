<?php
/** Visit and contact in one section: photo and map, then address, hours, call and WhatsApp. */

defined( 'ABSPATH' ) || exit;

$njc_photo = njc_opt( 'cafe_photo' ) ? njc_opt( 'cafe_photo' ) : njc_img( 'cafe.webp' );
$njc_badge = 'grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron/15 text-deep-orange';
$njc_cards = array(
	array( njc_tel_link(), 'phone', 'Call Us', 'Quick questions & orders', 'bg-saffron text-charcoal', 'bg-white/30' ),
	array( njc_whatsapp_link(), 'whatsapp', 'WhatsApp Us', "Send your order, we'll confirm", 'bg-[#2E7D32] text-white', 'bg-white/20' ),
);

njc_section_start( 'contact', 'visit', 'cream' );
?>
<div class="grid gap-6 lg:grid-cols-2 lg:gap-8">
	<div class="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift lg:aspect-[16/10]">
		<img src="<?php echo esc_url( $njc_photo ); ?>" alt="<?php echo esc_attr( njc_opt( 'name' ) ); ?> shop front" width="1200" height="900" loading="lazy" decoding="async" class="absolute inset-0 size-full object-cover">
	</div>
	<?php if ( njc_opt( 'maps_embed_url' ) ) : ?>
		<div class="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-light-grey shadow-soft ring-1 ring-saffron/10 lg:aspect-[16/10]">
			<iframe src="<?php echo esc_url( njc_opt( 'maps_embed_url' ) ); ?>" title="Map showing <?php echo esc_attr( njc_opt( 'name' ) ); ?>" class="absolute inset-0 size-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
		</div>
	<?php endif; ?>
</div>

<div class="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-8">
	<div class="reveal space-y-8 lg:pr-8">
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

	<div class="grid content-start gap-5">
		<?php if ( njc_opt( 'contact_intro' ) ) : ?>
			<p class="reveal text-lg text-charcoal/80"><?php echo esc_html( njc_opt( 'contact_intro' ) ); ?></p>
		<?php endif; ?>
		<?php foreach ( $njc_cards as list( $njc_href, $njc_icon_name, $njc_title, $njc_hint, $njc_style, $njc_icon_style ) ) : ?>
			<a href="<?php echo esc_url( $njc_href, array( 'https', 'tel' ) ); ?>"<?php echo 'whatsapp' === $njc_icon_name ? ' target="_blank" rel="noopener noreferrer"' : ''; ?> class="reveal group flex items-center gap-5 rounded-card p-6 shadow-soft transition duration-300 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none <?php echo esc_attr( $njc_style ); ?>">
				<span class="grid size-14 shrink-0 place-items-center rounded-2xl transition group-hover:scale-110 motion-reduce:transition-none <?php echo esc_attr( $njc_icon_style ); ?>"><?php echo njc_icon( $njc_icon_name, 'size-7' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
				<span>
					<span class="block text-xl font-bold"><?php echo esc_html( $njc_title ); ?></span>
					<span class="block text-sm opacity-85"><?php echo esc_html( $njc_hint ); ?></span>
					<span class="mt-1 block font-semibold"><?php echo esc_html( njc_opt( 'phone' ) ); ?></span>
				</span>
			</a>
		<?php endforeach; ?>
	</div>
</div>
<?php
njc_section_end();
