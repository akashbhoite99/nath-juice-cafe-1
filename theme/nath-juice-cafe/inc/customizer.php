<?php
/** Turns the list in defaults.php into fields under Appearance > Customize. */

defined( 'ABSPATH' ) || exit;

add_action(
	'customize_register',
	function ( $wp_customize ) {
		$sanitize = array(
			'text'     => 'sanitize_text_field',
			'textarea' => 'sanitize_textarea_field',
			'url'      => 'esc_url_raw',
			'image'    => 'esc_url_raw',
			'color'    => 'sanitize_hex_color',
			'number'   => 'absint',
			'select'   => 'sanitize_key',
		);
		$wp_customize->add_panel(
			'njc',
			array(
				'title'    => 'Nath Juice & Cafe',
				'priority' => 10,
			)
		);
		foreach ( njc_fields() as $id => $section ) {
			$wp_customize->add_section(
				'njc_' . $id,
				array(
					'title' => $section['title'],
					'panel' => 'njc',
				)
			);
			foreach ( $section['fields'] as $key => $field ) {
				list( $label, $default, $type ) = $field;
				$wp_customize->add_setting(
					'njc_' . $key,
					array(
						'default'           => $default,
						'sanitize_callback' => $sanitize[ $type ],
					)
				);
				$args = array(
					'label'   => $label,
					'section' => 'njc_' . $id,
				);
				if ( 'select' === $type ) {
					$args['choices'] = $field[3];
				} elseif ( 'number' === $type ) {
					$args['input_attrs'] = array( 'min' => 1 );
				}
				if ( 'image' === $type ) {
					$wp_customize->add_control( new WP_Customize_Image_Control( $wp_customize, 'njc_' . $key, $args ) );
				} elseif ( 'color' === $type ) {
					$wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, 'njc_' . $key, $args ) );
				} else {
					$wp_customize->add_control( 'njc_' . $key, $args + array( 'type' => $type ) );
				}
			}
		}
	}
);
