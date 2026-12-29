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
<?php // assets/js/theme.js adds the frosted style once the hero has scrolled past. ?>
<header data-njc-header class="njc-header fixed inset-x-0 top-0 z-50 transition-colors duration-300 bg-transparent">
	<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>

	<?php $njc_links = array( home_url( '/#top' ) => 'Home' ) + njc_nav_links(); // theme.js marks the section on screen with aria-current ?>
	<div class="mx-auto flex h-header w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
		<div class="njc-brand"><?php njc_the_logo(); ?></div>

		<nav aria-label="Main" data-njc-nav class="hidden lg:block">
			<ul class="flex items-center njc-glass rounded-full p-1">
				<?php foreach ( $njc_links as $njc_href => $njc_label ) : ?>
					<li class="group relative">
						<a href="<?php echo esc_url( $njc_href ); ?>"<?php echo 'Home' === $njc_label && is_front_page() ? ' aria-current="true"' : ''; ?> class="flex h-10 items-center gap-1.5 rounded-full px-2.5 font-medium whitespace-nowrap text-maroon transition-colors duration-300 hover:bg-white/40 aria-[current]:bg-white aria-[current]:shadow-soft xl:px-5">
							<?php echo esc_html( $njc_label ) . ( 'Menu' === $njc_label ? njc_icon( 'chevron', 'size-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180' ) : '' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG ?>
						</a>
						<?php if ( 'Menu' === $njc_label ) : ?>
							<div class="invisible absolute top-full left-0 translate-y-1 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none">
								<ul class="min-w-56 rounded-3xl bg-white p-2 shadow-lift">
									<?php foreach ( njc_menu_links() as $njc_sub => $njc_name ) : ?>
										<li><a href="<?php echo esc_url( $njc_sub ); ?>" class="block rounded-2xl px-4 py-2.5 font-medium whitespace-nowrap text-maroon hover:bg-saffron/15"><?php echo esc_html( $njc_name ); ?></a></li>
									<?php endforeach; ?>
								</ul>
							</div>
						<?php endif; ?>
					</li>
				<?php endforeach; ?>
			</ul>
		</nav>

		<div class="flex items-center gap-2 lg:justify-self-end">
			<a href="<?php echo esc_url( njc_tel_link(), array( 'tel' ) ); ?>" aria-label="Call Now" class="inline-flex size-11 items-center justify-center rounded-full text-maroon transition-colors hover:bg-white/50"><?php echo njc_icon( 'phone', 'size-5' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG ?></a>
			<?php // Hidden on phones: the floating WhatsApp button covers it. ?>
			<span class="hidden sm:inline-flex"><?php njc_the_button( njc_whatsapp_link(), 'Order on WhatsApp', array( 'variant' => 'light' ) ); ?></span>
			<button type="button" data-njc-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" class="group inline-flex size-11 items-center justify-center rounded-full bg-white text-maroon shadow-soft lg:hidden">
				<?php echo njc_icon( 'menu', 'size-6 group-aria-expanded:hidden' ) . njc_icon( 'close', 'size-6 hidden group-aria-expanded:block' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG ?>
			</button>
		</div>
	</div>

	<nav id="mobile-nav" aria-label="Mobile" data-njc-nav hidden class="max-h-[calc(100svh-var(--spacing-header))] overflow-y-auto px-5 pb-5 sm:px-8 lg:hidden">
		<ul class="flex flex-col njc-glass gap-1 rounded-3xl p-2">
			<?php foreach ( $njc_links as $njc_href => $njc_label ) : ?>
				<li>
					<a href="<?php echo esc_url( $njc_href ); ?>" class="block rounded-full px-5 py-3 text-lg font-medium text-maroon hover:bg-white/40 aria-[current]:bg-white"><?php echo esc_html( $njc_label ); ?></a>
					<?php if ( 'Menu' === $njc_label ) : ?>
						<ul class="my-1 ml-5 border-l border-maroon/25 pl-2">
							<?php foreach ( njc_menu_links() as $njc_sub => $njc_name ) : ?>
								<li><a href="<?php echo esc_url( $njc_sub ); ?>" class="block rounded-full px-4 py-2.5 text-maroon hover:bg-white/40"><?php echo esc_html( $njc_name ); ?></a></li>
							<?php endforeach; ?>
						</ul>
					<?php endif; ?>
				</li>
			<?php endforeach; ?>
		</ul>
	</nav>
</header>
<main id="main" class="flex-1">
