<?php
/** Franchise section. The form is not stored: assets/js/theme.js turns it into a WhatsApp message. */

defined( 'ABSPATH' ) || exit;

if ( ! njc_opt( 'franchise_title' ) ) {
	return;
}

$njc_number = preg_replace( '/\D/', '', njc_opt( 'franchise_whatsapp' ) ? njc_opt( 'franchise_whatsapp' ) : njc_opt( 'whatsapp' ) );
$njc_label  = 'mb-1.5 block text-sm font-semibold text-heading';
$njc_input  = 'block w-full rounded-2xl border border-maroon/50 bg-cream/40 px-4 py-3 text-base text-charcoal placeholder:text-charcoal/65 focus:border-maroon focus:bg-white';

njc_section_start( 'franchise', 'franchise', 'maroon' );
?>
<div class="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
	<div class="reveal">
		<ol class="space-y-6">
			<?php
			for ( $njc_i = 1; $njc_i <= 3; $njc_i++ ) :
				if ( ! njc_opt( "franchise_step{$njc_i}_title" ) ) {
					continue;
				}
				?>
				<li class="flex gap-5">
					<span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-sunshine text-xl font-bold text-maroon" aria-hidden="true"><?php echo (int) $njc_i; ?></span>
					<div>
						<h3 class="text-xl font-semibold text-cream"><?php echo esc_html( njc_opt( "franchise_step{$njc_i}_title" ) ); ?></h3>
						<p class="mt-1 leading-relaxed text-cream/80"><?php echo esc_html( njc_opt( "franchise_step{$njc_i}_text" ) ); ?></p>
					</div>
				</li>
			<?php endfor; ?>
		</ol>
		<div class="mt-10">
			<?php
			njc_the_button(
				'#franchise-form',
				njc_opt( 'franchise_cta' ),
				array(
					'size'       => 'lg',
					'icon_after' => 'arrow',
				)
			);
			?>
		</div>
	</div>

	<?php // Without scripts the form still opens WhatsApp, with the short message in the hidden field. ?>
	<form id="franchise-form" data-njc-enquiry action="https://wa.me/<?php echo esc_attr( $njc_number ); ?>" method="get" target="_blank" class="reveal scroll-mt-24 rounded-card bg-white p-6 text-charcoal shadow-lift sm:p-8">
		<input type="hidden" name="text" value="Franchise enquiry for <?php echo esc_attr( njc_opt( 'name' ) ); ?>">
		<h3 class="text-2xl font-bold text-heading"><?php echo esc_html( njc_opt( 'franchise_form_title' ) ); ?></h3>
		<div class="mt-6 grid gap-5 sm:grid-cols-2">
			<div>
				<label for="njc-f-name" class="<?php echo esc_attr( $njc_label ); ?>">Your name</label>
				<input id="njc-f-name" data-label="Name" type="text" required maxlength="80" autocomplete="name" class="<?php echo esc_attr( $njc_input ); ?>">
			</div>
			<div>
				<label for="njc-f-phone" class="<?php echo esc_attr( $njc_label ); ?>">Phone number</label>
				<input id="njc-f-phone" data-label="Phone" type="tel" required maxlength="20" autocomplete="tel" class="<?php echo esc_attr( $njc_input ); ?>">
			</div>
			<div>
				<label for="njc-f-city" class="<?php echo esc_attr( $njc_label ); ?>">City or area for the cafe</label>
				<input id="njc-f-city" data-label="City / area" type="text" required maxlength="100" class="<?php echo esc_attr( $njc_input ); ?>">
			</div>
			<div>
				<label for="njc-f-space" class="<?php echo esc_attr( $njc_label ); ?>">Do you have a shop space?</label>
				<select id="njc-f-space" data-label="Shop space" class="<?php echo esc_attr( $njc_input ); ?>">
					<option value="">Please choose (optional)</option>
					<option>Yes, I own one</option>
					<option>Yes, on rent</option>
					<option>Still looking</option>
				</select>
			</div>
			<div class="sm:col-span-2">
				<label for="njc-f-message" class="<?php echo esc_attr( $njc_label ); ?>">Message (optional)</label>
				<textarea id="njc-f-message" data-label="Message" rows="3" maxlength="600" class="<?php echo esc_attr( $njc_input ); ?>"></textarea>
			</div>
		</div>
		<button type="submit" class="mt-6 inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#2E7D32] px-7 text-lg font-semibold text-white shadow-soft transition duration-200 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none"><?php echo njc_icon( 'whatsapp', 'size-6' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG ?>Send on WhatsApp</button>
		<p class="mt-3 text-center text-sm text-charcoal/75">WhatsApp opens with your details filled in. Just press send.</p>
		<div role="status" class="text-center text-sm font-medium text-charcoal"><p data-njc-sent hidden class="mt-3 rounded-2xl bg-cream px-4 py-3">Now press send in WhatsApp. Didn't open? <a data-njc-again href="#" target="_blank" rel="noopener noreferrer" class="font-semibold text-deep-orange-ink underline">Open WhatsApp</a></p></div>
	</form>
</div>
<?php
njc_section_end();
