<?php
/**
 * Hero flavour: the drinks below take turns, a new one every day (or every few
 * days: Appearance > Customize > Nath Juice & Cafe > Hero animation).
 *
 * The browser works it out from the date, so a page kept by a caching plugin
 * still changes on time. Days are counted in Indian time, changing at midnight.
 * Preview one by adding ?flavour=mango (or any name in the list) to the address.
 */

defined( 'ABSPATH' ) || exit;

const NJC_FLAVOURS      = array( 'strawberry', 'mango', 'mixed', 'chocolate', 'rose', 'brownie' ); // the order they take turns in
const NJC_FLAVOUR_START = 20815; // 28 December 2026, day 1 of the first one (days since 1 January 1970)

function njc_flavour_days() {
	return max( 1, absint( njc_opt( 'hero_days' ) ) );
}

/** The flavour for today. This is what visitors without JavaScript see. */
function njc_flavour() {
	$mode = njc_opt( 'hero_mode' );
	if ( in_array( $mode, NJC_FLAVOURS, true ) ) {
		return $mode;
	}
	$day  = (int) floor( ( time() + 19800 ) / DAY_IN_SECONDS ) - NJC_FLAVOUR_START;
	$n    = count( NJC_FLAVOURS );
	$turn = (int) floor( $day / njc_flavour_days() ) % $n;
	return NJC_FLAVOURS[ ( $turn + $n ) % $n ];
}

/** Runs right after the hero's opening tag, before anything is drawn. */
function njc_flavour_script() {
	$auto = ! in_array( njc_opt( 'hero_mode' ), NJC_FLAVOURS, true );
	$js   = '(function(all,fixed,days){'
		. 'var q=(new URLSearchParams(location.search).get("flavour")||"").trim().toLowerCase(),n=all.length,d=Math.floor((Date.now()/1000+19800)/86400)-' . NJC_FLAVOUR_START . ';'
		. 'document.getElementById("top").dataset.flavour=all.indexOf(q)>=0?q:fixed||all[(Math.floor(d/days)%n+n)%n]'
		. '})(' . wp_json_encode( NJC_FLAVOURS ) . ',' . wp_json_encode( $auto ? '' : njc_flavour() ) . ',' . njc_flavour_days() . ');';
	wp_print_inline_script_tag( $js );
}

/** Setting for one drink: hero_color_mango, for example. Strawberry's names have no ending. */
function njc_flavour_opt( $key, $flavour ) {
	return trim( njc_opt( 'strawberry' === $flavour ? $key : $key . '_' . $flavour ) );
}

/** Prints a caption. Drinks with their own version of it get that one; CSS shows the one for today. */
function njc_the_flavour_text( $key ) {
	$defaults = njc_fields()['hero']['fields'];
	$shared   = array();
	foreach ( NJC_FLAVOURS as $flavour ) {
		if ( isset( $defaults[ $key . '_' . $flavour ] ) ) {
			printf( '<span data-only="%s">%s</span>', esc_attr( $flavour ), esc_html( njc_opt( $key . '_' . $flavour ) ) );
		} else {
			$shared[] = $flavour;
		}
	}
	printf( '<span data-only="%s">%s</span>', esc_attr( implode( ' ', $shared ) ), esc_html( njc_opt( $key ) ) );
}

/** Width of the giant word in units of its font size, so that any word fills the screen without being cut off. */
function njc_word_width( $word ) {
	$narrow = array(
		'M' => 0.75,
		'W' => 0.71,
		'I' => 0.23,
		' ' => 0.23,
		'T' => 0.4,
		'F' => 0.4,
		'L' => 0.4,
		'E' => 0.41,
	);
	$width  = 0;
	foreach ( preg_split( '//u', mb_strtoupper( $word ), -1, PREG_SPLIT_NO_EMPTY ) as $letter ) {
		$width += isset( $narrow[ $letter ] ) ? $narrow[ $letter ] : 0.485;
	}
	return max( 1, round( $width, 2 ) );
}
