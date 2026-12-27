<?php defined( 'ABSPATH' ) || exit; ?>
<!DOCTYPE html>
<html <?php language_attributes(); ?> class="antialiased">
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'flex min-h-svh flex-col' ); ?>>
<?php wp_body_open(); ?>
<?php // assets/js/theme.js adds the frosted style after a little scrolling. ?>
<header data-njc-header class="njc-header fixed inset-x-0 top-0 z-50 transition-colors duration-300 bg-transparent">
	<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>

	<div class="mx-auto flex h-header w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
		<?php njc_the_logo(); ?>

		<nav aria-label="Main" class="hidden lg:block">
			<ul class="flex items-center gap-8">
				<?php foreach ( njc_nav_links() as $href => $label ) : ?>
					<li><a href="<?php echo esc_url( $href ); ?>" class="relative font-medium text-charcoal transition-colors hover:text-deep-orange after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-saffron after:transition-all hover:after:w-full"><?php echo esc_html( $label ); ?></a></li>
				<?php endforeach; ?>
			</ul>
		</nav>

		<div class="flex items-center gap-2">
			<?php
			njc_the_button(
				njc_tel_link(),
				'Call',
				array(
					'variant'     => 'outline',
					'size'        => 'sm',
					'icon'        => 'phone',
					'icon_class'  => 'size-4',
					'label_class' => 'hidden sm:inline',
					'aria'        => 'Call Now',
				)
			);
			?>
			<?php // Hidden on phones: the floating WhatsApp button covers them. ?>
			<span class="hidden sm:inline-flex">
				<?php
				njc_the_button(
					njc_whatsapp_link(),
					'WhatsApp',
					array(
						'variant'    => 'whatsapp',
						'size'       => 'sm',
						'icon'       => 'whatsapp',
						'icon_class' => 'size-4',
					)
				);
				?>
			</span>
			<button type="button" data-njc-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" class="group ml-1 inline-flex size-10 items-center justify-center rounded-full text-maroon hover:bg-saffron/15 lg:hidden">
				<?php echo njc_icon( 'menu', 'size-6 group-aria-expanded:hidden' ) . njc_icon( 'close', 'size-6 hidden group-aria-expanded:block' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG ?>
			</button>
		</div>
	</div>

	<nav id="mobile-nav" aria-label="Mobile" hidden class="border-t border-saffron/20 bg-cream lg:hidden">
		<ul class="mx-auto flex w-full max-w-7xl flex-col px-5 py-3 sm:px-8">
			<?php foreach ( njc_nav_links() as $href => $label ) : ?>
				<li><a href="<?php echo esc_url( $href ); ?>" class="block rounded-xl px-3 py-3 text-lg font-medium text-charcoal hover:bg-saffron/10 hover:text-deep-orange"><?php echo esc_html( $label ); ?></a></li>
			<?php endforeach; ?>
		</ul>
	</nav>
</header>
<main id="main" class="flex-1">
