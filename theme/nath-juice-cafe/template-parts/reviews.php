<?php
/** Shown only once at least one review is published in wp-admin > Reviews. */

defined( 'ABSPATH' ) || exit;

$njc_reviews = njc_reviews();
if ( ! $njc_reviews ) {
	return;
}
$njc_colours = array( '#F57C00', '#D84315', '#6D1B0E', '#2E7D32', '#BF360C', '#E65100' );

njc_section_start(
	'reviews',
	'reviews',
	'warm',
	function () {
		if ( njc_opt( 'reviews_url' ) ) {
			njc_the_button(
				njc_opt( 'reviews_url' ),
				'See all reviews on Google',
				array(
					'variant'    => 'outline',
					'icon_after' => 'arrow',
					'class'      => 'self-start lg:self-auto',
				)
			);
		}
	}
);
?>
<ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
	<?php
	foreach ( $njc_reviews as $njc_i => $njc_review ) :
		$njc_rating   = min( 5, max( 1, (int) get_post_meta( $njc_review->ID, '_njc_rating', true ) ) );
		$njc_source   = get_post_meta( $njc_review->ID, '_njc_source', true );
		$njc_initials = '';
		foreach ( array_slice( preg_split( '/\s+/u', trim( $njc_review->post_title ) ), 0, 2 ) as $njc_word ) {
			$njc_initials .= mb_strtoupper( mb_substr( $njc_word, 0, 1 ) );
		}
		?>
		<li class="reveal">
			<figure class="relative flex h-full flex-col rounded-card bg-white p-7 shadow-soft ring-1 ring-saffron/10">
				<span class="absolute top-3 right-6 font-serif text-7xl leading-none text-saffron/20" aria-hidden="true">&ldquo;</span>
				<div class="text-xl leading-none tracking-wider text-sunshine" role="img" aria-label="<?php echo esc_attr( $njc_rating ); ?> out of 5 stars"><?php echo esc_html( str_repeat( '★', $njc_rating ) . str_repeat( '☆', 5 - $njc_rating ) ); ?></div>
				<blockquote class="mt-4 flex-1 leading-relaxed text-charcoal/85"><p><?php echo esc_html( get_post_meta( $njc_review->ID, '_njc_text', true ) ); ?></p></blockquote>
				<figcaption class="mt-6 flex items-center gap-3">
					<span class="grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white shadow-soft" style="background:<?php echo esc_attr( $njc_colours[ $njc_i % 6 ] ); ?>" aria-hidden="true"><?php echo esc_html( $njc_initials ); ?></span>
					<span>
						<span class="block font-semibold text-heading"><?php echo esc_html( $njc_review->post_title ); ?></span>
						<?php if ( $njc_source ) : ?>
							<span class="block text-sm text-charcoal/60"><?php echo esc_html( $njc_source ); ?></span>
						<?php endif; ?>
					</span>
				</figcaption>
			</figure>
		</li>
	<?php endforeach; ?>
</ul>
<?php
njc_section_end();
