<?php
/** Inline SVG icons. They take the text colour around them. */

defined( 'ABSPATH' ) || exit;

function njc_icon( $name, $class = 'size-5' ) {
	static $icons = array(
		'chevron' => array( 'stroke', '2', '<path d="m6 9 6 6 6-6"/>' ),
		'phone' => array( 'stroke', '2', '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />' ),
		'whatsapp' => array( 'fill', '2', '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />' ),
		'menu' => array( 'stroke', '2', '<path d="M4 7h16M4 12h16M4 17h16" />' ),
		'close' => array( 'stroke', '2', '<path d="M6 6l12 12M18 6L6 18" />' ),
		'pin' => array( 'stroke', '2', '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /> <circle cx="12" cy="10" r="2.5" />' ),
		'leaf' => array( 'stroke', '1.8', '<path d="M5 19c0-8 5-14 15-15 0 10-6 15-14 15" /> <path d="M5 19c3-4 6-7 10-9" />' ),
		'heart' => array( 'stroke', '1.8', '<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z" />' ),
		'sparkle' => array( 'stroke', '1.8', '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /> <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />' ),
		'wallet' => array( 'stroke', '1.8', '<rect x="3" y="6" width="18" height="13" rx="3" /> <path d="M3 10h18M16 14.5h2" />' ),
		'glass' => array( 'stroke', '1.8', '<path d="M6 7h12l-1.5 13a1 1 0 0 1-1 .9h-7a1 1 0 0 1-1-.9z" /> <path d="M13 7l2-4h3M7 12h10" />' ),
		'smile' => array( 'stroke', '1.8', '<circle cx="12" cy="12" r="9" /> <path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />' ),
		'plate' => array( 'stroke', '1.8', '<circle cx="12" cy="12" r="6.5" /> <circle cx="12" cy="12" r="3.5" /> <path d="M2.5 4v5a1.5 1.5 0 0 0 1.5 1.5V20M4 4v4M21.5 4c-1.5 1-2 3-2 6h2v10" />' ),
		'arrow' => array( 'stroke', '2', '<path d="M5 12h14M13 6l6 6-6 6" />' ),
		'clock' => array( 'stroke', '2', '<circle cx="12" cy="12" r="9" /> <path d="M12 7v5l3 2" />' ),
	);
	list( $kind, $width, $body ) = $icons[ $name ];
	$paint = 'fill' === $kind ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="' . $width . '" stroke-linecap="round" stroke-linejoin="round"';
	// $body is fixed markup from the list above, never user input.
	return '<svg viewBox="0 0 24 24" ' . $paint . ' class="' . esc_attr( $class ) . '" aria-hidden="true">' . $body . '</svg>';
}
