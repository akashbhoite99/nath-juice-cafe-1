<?php
defined( 'ABSPATH' ) || exit;
$njc_heading = 'mb-4 font-semibold text-sunshine';
$njc_link    = 'text-cream/85 hover:text-sunshine';
$njc_social  = array_filter(
	array(
		'Instagram' => njc_opt( 'instagram' ),
		'Facebook'  => njc_opt( 'facebook' ),
	)
);
$njc_credits = get_page_by_path( 'credits' );
?>
</main>
<footer class="relative z-10 bg-maroon text-cream">
	<div class="h-1.5 bg-brand-gradient" aria-hidden="true"></div>

	<div class="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
		<div class="space-y-4">
			<?php njc_the_logo( 'size-16', true ); ?>
			<p class="text-lg font-semibold text-sunshine"><?php echo esc_html( njc_opt( 'tagline' ) ); ?></p>
			<p class="text-sm text-cream/80"><?php echo esc_html( njc_opt( 'description' ) ); ?></p>
		</div>

		<div>
			<h2 class="<?php echo esc_attr( $njc_heading ); ?>">Quick Links</h2>
			<ul class="space-y-2">
				<?php foreach ( njc_nav_links() as $njc_href => $njc_label ) : ?>
					<li><a href="<?php echo esc_url( $njc_href ); ?>" class="<?php echo esc_attr( $njc_link ); ?>"><?php echo esc_html( $njc_label ); ?></a></li>
				<?php endforeach; ?>
			</ul>
		</div>

		<div>
			<h2 class="<?php echo esc_attr( $njc_heading ); ?>">Contact Us</h2>
			<ul class="space-y-3 text-cream/85">
				<li class="flex gap-3">
					<?php echo njc_icon( 'pin', 'mt-0.5 size-5 shrink-0 text-sunshine' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
					<address class="not-italic"><?php echo esc_html( njc_opt( 'address1' ) ); ?><br><?php echo esc_html( njc_opt( 'address2' ) . ', ' . njc_opt( 'city' ) . ' ' . njc_opt( 'pincode' ) ); ?></address>
				</li>
				<li><a href="<?php echo esc_url( njc_tel_link(), array( 'tel' ) ); ?>" class="flex gap-3 hover:text-sunshine"><?php echo njc_icon( 'phone', 'size-5 shrink-0 text-sunshine' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php echo esc_html( njc_opt( 'phone' ) ); ?></a></li>
				<li><a href="<?php echo esc_url( njc_whatsapp_link() ); ?>" target="_blank" rel="noopener noreferrer" class="flex gap-3 hover:text-sunshine"><?php echo njc_icon( 'whatsapp', 'size-5 shrink-0 text-sunshine' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>WhatsApp</a></li>
			</ul>
		</div>

		<div>
			<h2 class="<?php echo esc_attr( $njc_heading ); ?>">Opening Hours</h2>
			<ul class="space-y-2 text-cream/85">
				<?php foreach ( njc_hours() as $njc_row ) : ?>
					<li class="flex gap-3">
						<?php echo njc_icon( 'clock', 'mt-0.5 size-5 shrink-0 text-sunshine' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
						<span><span class="font-medium text-cream"><?php echo esc_html( $njc_row[0] ); ?></span><br><?php echo esc_html( $njc_row[1] ); ?></span>
					</li>
				<?php endforeach; ?>
			</ul>
			<?php if ( $njc_social ) : ?>
				<h2 class="mt-6 mb-3 font-semibold text-sunshine">Follow Us</h2>
				<ul class="flex gap-4">
					<?php foreach ( $njc_social as $njc_label => $njc_href ) : ?>
						<li><a href="<?php echo esc_url( $njc_href ); ?>" target="_blank" rel="noopener noreferrer" class="<?php echo esc_attr( $njc_link ); ?>"><?php echo esc_html( $njc_label ); ?></a></li>
					<?php endforeach; ?>
				</ul>
			<?php endif; ?>
		</div>
	</div>

	<div class="border-t border-cream/15">
		<div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-5 pb-24 text-sm text-cream/70 sm:px-8 lg:pb-5">
			<div>
				&copy; <?php echo esc_html( wp_date( 'Y' ) . ' ' . njc_opt( 'name' ) ); ?>. All rights reserved.
				<?php if ( $njc_credits && 'publish' === $njc_credits->post_status ) : ?>
					<a href="<?php echo esc_url( get_permalink( $njc_credits ) ); ?>" class="mt-2 block text-xs text-cream/60 underline underline-offset-2 hover:text-sunshine">Photo credits</a>
				<?php endif; ?>
			</div>
			<div class="ml-auto"><?php get_template_part( 'template-parts/studio-credit' ); ?></div>
		</div>
	</div>
</footer>

<?php // Floating WhatsApp button: phones and tablets only, clear of the iPhone home bar. ?>
<a href="<?php echo esc_url( njc_whatsapp_link() ); ?>" target="_blank" rel="noopener noreferrer" aria-label="Order on WhatsApp" data-njc-float class="fixed right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#2E7D32] text-white shadow-lift transition hover:scale-105 hover:bg-fresh-green motion-reduce:transition-none lg:hidden" style="bottom:max(1rem,env(safe-area-inset-bottom))"><?php echo njc_icon( 'whatsapp', 'size-7' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
<?php wp_footer(); ?>
</body>
</html>
