<?php
/**
 * Nath Juice & Cafe theme.
 *
 * inc/defaults.php    default business details and texts
 * inc/customizer.php  Appearance > Customize fields for them
 * inc/content.php     Menu Items and Reviews in wp-admin
 * inc/flavour.php     strawberry, mango and mixed fruit, taking turns
 * inc/setup.php       fills in the starting menu when the theme is activated
 * inc/template.php    small helpers used by the templates
 */

defined( 'ABSPATH' ) || exit;

require get_template_directory() . '/inc/defaults.php';
require get_template_directory() . '/inc/customizer.php';
require get_template_directory() . '/inc/content.php';
require get_template_directory() . '/inc/flavour.php';
require get_template_directory() . '/inc/setup.php';
require get_template_directory() . '/inc/icons.php';
require get_template_directory() . '/inc/template.php';

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
		add_image_size( 'njc-card', 800, 600, true ); // 4:3 menu photo
	}
);

/** Version = file time, so browsers and caches fetch a file again after an update. */
function njc_asset_version( $file ) {
	$path = get_template_directory() . $file;
	return file_exists( $path ) ? (string) filemtime( $path ) : '1.0.0';
}

add_action(
	'wp_enqueue_scripts',
	function () {
		$uri = get_template_directory_uri();
		wp_enqueue_style( 'njc-theme', $uri . '/assets/css/theme.css', array(), njc_asset_version( '/assets/css/theme.css' ) );
		wp_enqueue_script(
			'njc-theme',
			$uri . '/assets/js/theme.js',
			array(),
			njc_asset_version( '/assets/js/theme.js' ),
			array(
				'strategy'  => 'defer',
				'in_footer' => true,
			)
		);

		if ( is_front_page() ) {
			// The 3D code itself is a second file that main.js loads only when needed.
			wp_enqueue_script_module( 'njc-hero', $uri . '/assets/js/hero/main.js', array(), njc_asset_version( '/assets/js/hero/main.js' ) );
			// The home page is built from templates, so editor block styles are unused there.
			wp_dequeue_style( 'wp-block-library' );
			wp_dequeue_style( 'global-styles' );
			wp_dequeue_style( 'classic-theme-styles' );
		}
	},
	20
);

add_action(
	'wp_head',
	function () {
		$uri = get_template_directory_uri();
		echo '<meta name="theme-color" content="#F57C00">' . "\n";
		if ( is_front_page() ) {
			// Fetch the animation's files side by side instead of one after another.
			$dir = get_template_directory() . '/assets/js/hero/';
			foreach ( array_merge( (array) glob( $dir . 'mount-*.js' ), (array) glob( $dir . 'chunk-*.js' ) ) as $file ) {
				printf( '<link rel="modulepreload" href="%s" media="(prefers-reduced-motion: no-preference)">' . "\n", esc_url( $uri . '/assets/js/hero/' . basename( $file ) ) );
			}
			printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $uri . '/assets/fonts/anton-400.woff2' ) );
		}
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $uri . '/assets/fonts/poppins-700.woff2' ) );
		if ( ! has_site_icon() ) {
			printf( '<link rel="icon" href="%s" type="image/png">' . "\n", esc_url( $uri . '/assets/images/icon.png' ) );
			printf( '<link rel="apple-touch-icon" href="%s">' . "\n", esc_url( $uri . '/assets/images/apple-icon.png' ) );
		}
		// Leave the description to an SEO plugin when there is one.
		if ( is_front_page() && ! defined( 'WPSEO_VERSION' ) && ! defined( 'RANK_MATH_VERSION' ) && ! defined( 'AIOSEO_VERSION' ) ) {
			printf( '<meta name="description" content="%s">' . "\n", esc_attr( njc_opt( 'description' ) ) );
		}
	},
	1
);

// Every current browser shows emoji by itself; WordPress's extra script for them only costs time.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );

/** Home page title: "Nath Juice & Cafe | Made Fresh. Served with Love." */
add_filter(
	'document_title_parts',
	function ( $parts ) {
		if ( is_front_page() ) {
			return array(
				'title'   => njc_opt( 'name' ),
				'tagline' => njc_opt( 'tagline' ),
			);
		}
		$parts['site'] = njc_opt( 'name' );
		return $parts;
	}
);
add_filter(
	'document_title_separator',
	function () {
		return '|';
	}
);
