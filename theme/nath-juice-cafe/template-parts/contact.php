<?php
defined( 'ABSPATH' ) || exit;

$njc_cards = array(
	array( njc_tel_link(), 'phone', 'Call Us', 'Quick questions & orders', 'bg-saffron text-charcoal', 'bg-white/30' ),
	array( njc_whatsapp_link(), 'whatsapp', 'WhatsApp Us', "Send your order, we'll confirm", 'bg-[#2E7D32] text-white', 'bg-white/20' ),
);

njc_section_start( 'contact', 'contact', 'white' );
?>
<div class="grid gap-8 lg:grid-cols-5">
	<div class="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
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

	<div class="reveal relative min-h-80 overflow-hidden rounded-card bg-light-grey shadow-soft ring-1 ring-saffron/10 lg:col-span-3">
		<?php if ( njc_opt( 'maps_embed_url' ) ) : ?>
			<iframe src="<?php echo esc_url( njc_opt( 'maps_embed_url' ) ); ?>" title="Map showing <?php echo esc_attr( njc_opt( 'name' ) ); ?>" class="absolute inset-0 size-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
		<?php endif; ?>
	</div>
</div>
<?php
njc_section_end();
