<?php
/**
 * Default business details and texts.
 * Change them in wp-admin (Appearance > Customize), not here: values saved
 * there replace these ones.
 *
 * Each field: key => array( label, default value, type )
 */

defined( 'ABSPATH' ) || exit;

function njc_fields() {
	static $fields = null;
	if ( null !== $fields ) {
		return $fields;
	}

	$place = rawurlencode( 'Nath Juice Centre, Narpatgiri Chowk, Anupama Heights, 398, New Mangalwar Peth Rd, Somwar Peth, Pune, Maharashtra 411001' );

	$fields = array(
		'business' => array(
			'title'  => 'Business details',
			'fields' => array(
				'name'             => array( 'Name', 'Nath Juice & Cafe', 'text' ),
				'tagline'          => array( 'Tagline', 'Made Fresh. Served with Love.', 'text' ),
				'description'      => array( 'Short description (footer and Google)', 'Fresh juices, thick milkshakes and cafe favourites, made fresh and served with love.', 'textarea' ),
				'phone'            => array( 'Phone, as shown', '+91 79726 36548', 'text' ),
				'whatsapp'         => array( 'WhatsApp number, with country code', '917972636548', 'text' ),
				'whatsapp_message' => array( 'WhatsApp message filled in for the customer', "Hi Nath Juice & Cafe! I'd like to place an order.", 'textarea' ),
				'address1'         => array( 'Address line 1', 'Anupama Heights, 398, New Mangalwar Peth Rd', 'text' ),
				'address2'         => array( 'Address line 2', 'Narpatgiri Chowk, Somwar Peth', 'text' ),
				'city'             => array( 'City', 'Pune', 'text' ),
				'pincode'          => array( 'PIN code', '411001', 'text' ),
				'state'            => array( 'State', 'Maharashtra', 'text' ),
				'hours'            => array( 'Opening hours, one per line: days | time', 'Every day | 9:00 AM – 11:00 PM', 'textarea' ),
				'cafe_photo'       => array( 'Cafe photo', '', 'image' ),
				'maps_url'         => array( 'Google Maps link (Get Directions)', 'https://www.google.com/maps/search/?api=1&query=' . $place, 'url' ),
				'maps_embed_url'   => array( 'Google Maps embed address (the src="…" part only)', 'https://www.google.com/maps?q=' . $place . '&output=embed', 'url' ),
				'reviews_url'      => array( 'Google reviews link (empty = hidden)', '', 'url' ),
				'instagram'        => array( 'Instagram link (empty = hidden)', '', 'url' ),
				'facebook'         => array( 'Facebook link (empty = hidden)', '', 'url' ),
			),
		),
		'hero'     => array(
			'title'  => 'Hero animation (top of the home page)',
			'fields' => array(
				'hero_mode'            => array(
					'Drink',
					'auto',
					'select',
					array(
						'auto'       => 'A different one in turn',
						'strawberry' => 'Always strawberry',
						'mango'      => 'Always mango',
						'mixed'      => 'Always mixed fruit',
						'chocolate'  => 'Always chocolate',
						'rose'       => 'Always rose',
						'brownie'    => 'Always chocolate brownie',
					),
				),
				'hero_days'            => array( 'Days before the drink changes (1 = a new one every day)', '1', 'number' ),
				'hero_word'            => array( 'Strawberry: giant background word (empty = none)', 'Strawberry', 'text' ),
				'hero_color'           => array( 'Strawberry: background colour', '#F2789B', 'color' ),
				'hero_word_mango'      => array( 'Mango: giant background word (empty = none)', 'Mango', 'text' ),
				'hero_color_mango'     => array( 'Mango: background colour', '#FFCB47', 'color' ),
				'hero_word_mixed'      => array( 'Mixed fruit: giant background word (empty = none)', 'Mixed Fruit', 'text' ),
				'hero_color_mixed'     => array( 'Mixed fruit: background colour', '#A8D86C', 'color' ),
				'hero_word_chocolate'  => array( 'Chocolate: giant background word (empty = none)', 'Chocolate', 'text' ),
				'hero_color_chocolate' => array( 'Chocolate: background colour', '#DDA876', 'color' ),
				'hero_word_rose'       => array( 'Rose: giant background word (empty = none)', 'Rose', 'text' ),
				'hero_color_rose'      => array( 'Rose: background colour', '#E9A6D0', 'color' ),
				'hero_word_brownie'    => array( 'Chocolate brownie: giant background word (empty = none)', 'Brownie', 'text' ),
				'hero_color_brownie'   => array( 'Chocolate brownie: background colour', '#8FD1C5', 'color' ),
				'hero_headline'        => array( 'Headline', 'Freshness in Every Sip.', 'text' ),
				'hero_tagline'         => array( 'Line under the headline', 'Made Fresh. Served with Love.', 'text' ),
				'hero_fall'            => array( 'Caption: fruit falling', 'Picked ripe. Washed fresh.', 'text' ),
				'hero_fall_chocolate'  => array( 'Caption: chocolate falling', 'Rich, real chocolate.', 'text' ),
				'hero_fall_rose'       => array( 'Caption: rose petals falling', 'Fragrant rose, in every sip.', 'text' ),
				'hero_fall_brownie'    => array( 'Caption: brownies falling', 'Fudgy chocolate brownie.', 'text' ),
				'hero_splash'          => array( 'Caption: milk splash (milkshakes)', 'Blended with chilled milk.', 'text' ),
				'hero_splash_mixed'    => array( 'Caption: juice splash (mixed fruit)', 'Blended from seasonal fruit.', 'text' ),
				'hero_fill'            => array( 'Caption: glass filling', 'Poured fresh, just for you.', 'text' ),
				'hero_reveal'          => array( 'Final headline', 'Your Happiness, Served Fresh.', 'text' ),
				'hero_cta'             => array( 'Button', 'Explore Our Menu', 'text' ),
				'hero_loading'         => array( 'Loading message', 'Preparing your milkshake…', 'text' ),
				'hero_loading_mixed'   => array( 'Loading message (mixed fruit)', 'Preparing your juice…', 'text' ),
			),
		),
		'headings' => array(
			'title'  => 'Section headings',
			'fields' => array(
				'best_eyebrow'    => array( 'Best sellers: small label', 'Customer Favourites', 'text' ),
				'best_title'      => array( 'Best sellers: title', 'Our Best Sellers', 'text' ),
				'best_intro'      => array( 'Best sellers: intro', 'The glasses our regulars come back for, again and again.', 'textarea' ),
				'juices_eyebrow'  => array( 'Juices: small label', 'Pressed to Order', 'text' ),
				'juices_title'    => array( 'Juices: title', 'Fresh Juices', 'text' ),
				'juices_intro'    => array( 'Juices: intro', '100% fresh fruit, squeezed the moment you order. No added water.', 'textarea' ),
				'shakes_eyebrow'  => array( 'Shakes: small label', 'Thick & Creamy', 'text' ),
				'shakes_title'    => array( 'Shakes: title', 'Milkshakes & Smoothies', 'text' ),
				'shakes_intro'    => array( 'Shakes: intro', 'Real fruit, chilled milk and a whole lot of love in every glass.', 'textarea' ),
				'cafe_eyebrow'    => array( 'Cafe menu: small label', 'Bites & Brews', 'text' ),
				'cafe_title'      => array( 'Cafe menu: title', 'Special Cafe Menu', 'text' ),
				'cafe_intro'      => array( 'Cafe menu: intro', 'Hot snacks and cafe classics to go with your favourite drink.', 'textarea' ),
				'why_eyebrow'     => array( 'Why us: small label', 'The Nath Difference', 'text' ),
				'why_title'       => array( 'Why us: title', 'Why Choose Nath Juice & Cafe?', 'text' ),
				'reviews_eyebrow' => array( 'Reviews: small label', 'Happy Customers', 'text' ),
				'reviews_title'   => array( 'Reviews: title', 'What People Say', 'text' ),
				'visit_eyebrow'   => array( 'Visit & contact: small label', 'Come Say Hello', 'text' ),
				'visit_title'     => array( 'Visit & contact: title', 'Visit & Contact Us', 'text' ),
				'visit_intro'     => array( 'Visit & contact: intro', 'Pull up a chair, grab a glass and take a fresh break with us.', 'textarea' ),
				'contact_intro'   => array( 'Visit & contact: line above the call button', "Call or WhatsApp us to order ahead. We'll have it ready when you arrive.", 'textarea' ),
			),
		),
		'franchise' => array(
			'title'  => 'Franchise section and form',
			'fields' => array(
				'franchise_eyebrow'     => array( 'Small label', 'Franchise', 'text' ),
				'franchise_title'       => array( 'Title (empty = section hidden)', 'Open Your Own Nath Juice & Cafe', 'text' ),
				'franchise_intro'       => array( 'Intro', 'Love fresh juice and good company? Bring Nath Juice & Cafe to your area.', 'textarea' ),
				'franchise_step1_title' => array( 'Step 1: title (empty = hidden)', 'Share your details', 'text' ),
				'franchise_step1_text'  => array( 'Step 1: text', 'Fill in the short form and send it to us on WhatsApp.', 'textarea' ),
				'franchise_step2_title' => array( 'Step 2: title (empty = hidden)', 'Talk to us', 'text' ),
				'franchise_step2_text'  => array( 'Step 2: text', "We'll discuss your location, your budget and your questions.", 'textarea' ),
				'franchise_step3_title' => array( 'Step 3: title (empty = hidden)', 'Plan your cafe', 'text' ),
				'franchise_step3_text'  => array( 'Step 3: text', "If it's a good fit for both of us, we'll plan the next steps together.", 'textarea' ),
				'franchise_cta'         => array( 'Button', 'Enquire Now', 'text' ),
				'franchise_form_title'  => array( 'Form: title', 'Franchise Enquiry', 'text' ),
				'franchise_whatsapp'    => array( 'WhatsApp number for enquiries, with country code (empty = the main number)', '', 'text' ),
			),
		),
		'features' => array(
			'title'  => 'Why choose us: the six points',
			'fields' => array(),
		),
	);

	$features = array(
		array( 'Fresh Every Day', 'Fruit bought fresh and cut to order. No pre-made mixes, no shortcuts.' ),
		array( 'Made in Front of You', 'Watch your juice or shake being made, right at the counter.' ),
		array( 'Clean & Hygienic', 'Spotless counters, filtered water and fresh ice, every single time.' ),
		array( 'Honest Prices', 'Generous glasses at prices that bring you back again and again.' ),
		array( 'Served with Love', "A warm smile with every order. That's the Nath way." ),
		array( 'Something for Everyone', 'Juices, shakes, smoothies and cafe bites for the whole family.' ),
	);
	foreach ( $features as $i => $f ) {
		$n = $i + 1;
		$fields['features']['fields'][ "feature{$n}_title" ] = array( "Point $n: title (empty = hidden)", $f[0], 'text' );
		$fields['features']['fields'][ "feature{$n}_text" ]  = array( "Point $n: text", $f[1], 'textarea' );
	}
	return $fields;
}

/** A saved Customizer value, or its default. */
function njc_opt( $key ) {
	static $defaults = null;
	if ( null === $defaults ) {
		$defaults = array();
		foreach ( njc_fields() as $section ) {
			foreach ( $section['fields'] as $k => $f ) {
				$defaults[ $k ] = $f[1];
			}
		}
	}
	return get_theme_mod( 'njc_' . $key, isset( $defaults[ $key ] ) ? $defaults[ $key ] : '' );
}
