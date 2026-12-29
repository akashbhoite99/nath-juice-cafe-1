<?php
/** Home page. The section order is set here. */

defined( 'ABSPATH' ) || exit;

get_header();
foreach ( array( 'hero', 'menu', 'why-us', 'reviews', 'franchise', 'contact' ) as $njc_part ) {
	get_template_part( 'template-parts/' . $njc_part );
}
get_footer();
