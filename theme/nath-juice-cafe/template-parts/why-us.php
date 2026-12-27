<?php
defined( 'ABSPATH' ) || exit;

njc_section_start( 'why-us', 'why', 'white' );
?>
<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
	<?php
	foreach ( array( 'leaf', 'glass', 'sparkle', 'wallet', 'heart', 'smile' ) as $njc_i => $njc_icon_name ) :
		$njc_n = 'feature' . ( $njc_i + 1 );
		if ( ! njc_opt( $njc_n . '_title' ) ) {
			continue;
		}
		?>
		<li class="reveal">
			<div class="group h-full rounded-card bg-cream p-7 ring-1 ring-saffron/10 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
				<span class="inline-grid size-14 place-items-center rounded-2xl bg-brand-gradient text-maroon shadow-soft transition group-hover:rotate-6 motion-reduce:transition-none"><?php echo njc_icon( $njc_icon_name, 'size-7' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
				<h3 class="mt-5 text-xl font-semibold text-heading"><?php echo esc_html( njc_opt( $njc_n . '_title' ) ); ?></h3>
				<p class="mt-2 leading-relaxed text-charcoal/75"><?php echo esc_html( njc_opt( $njc_n . '_text' ) ); ?></p>
			</div>
		</li>
	<?php endforeach; ?>
</ul>
<?php
njc_section_end();
