<?php
/**
 * "Developed & managed by EnterOdd" badge in the footer.
 *
 * Same badge as on villageouting.com.
 */

defined( 'ABSPATH' ) || exit;

$njc_logo_url = get_theme_file_uri( 'assets/images/enterodd.png' );

// Left edge and width of each letter in the 693 pixel wide logo, so the letters can rise one by one.
$njc_letters = array( array( 0, 90 ), array( 90, 84 ), array( 174, 57.5 ), array( 231.5, 90.5 ), array( 322, 57 ), array( 379, 93 ), array( 472, 188 ), array( 660, 33 ) );
?>
<a class="credit" href="https://enterodd.com/" target="_blank" rel="noopener" aria-label="Developed &amp; managed by EnterOdd (opens in a new tab)" data-credit translate="no" style="--credit-logo:url('<?php echo esc_url( $njc_logo_url ); ?>')">
	<span class="credit__edge" aria-hidden="true"></span>
	<span class="credit__spot" aria-hidden="true"></span>
	<span class="credit__label">Developed &amp; managed by</span>
	<span class="credit__logo" role="img" aria-label="EnterOdd">
		<?php foreach ( $njc_letters as $njc_i => $njc_letter ) : ?>
			<span class="credit__glyph<?php echo 7 === $njc_i ? ' credit__glyph--dot' : ''; ?>" style="<?php echo esc_attr( sprintf( 'left:%.3F%%;width:%.3F%%;--i:%d;--img-w:%.3F%%;--img-x:%.3F%%', $njc_letter[0] / 6.93, $njc_letter[1] / 6.93, $njc_i, 69300 / $njc_letter[1], -100 * $njc_letter[0] / $njc_letter[1] ) ); ?>"><img src="<?php echo esc_url( $njc_logo_url ); ?>" alt="" width="693" height="141" decoding="async" draggable="false"></span>
		<?php endforeach; ?>
		<span class="credit__sheen"></span>
		<span class="credit__sheen credit__sheen--hover"></span>
		<span class="credit__glow"></span>
		<span class="credit__ring"></span>
		<span class="credit__flare"></span>
	</span>
</a>
