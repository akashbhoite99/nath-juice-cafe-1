<?php
/**
 * The scroll-controlled strawberry, mango or mixed fruit story (which one: inc/flavour.php). This prints the text, so Google and
 * screen readers can read it; assets/js/hero/main.js adds the 3D and the scrolling.
 * "calm:" styles are the still version (reduce motion is on, or no 3D).
 * --len-m / --len-d: how many screens long the story is on phones / desktops.
 */

defined( 'ABSPATH' ) || exit;

$njc_panel = 'absolute inset-0 flex px-6';
$njc_glow  = 'njc-glow'; // keeps text readable over the berries
$njc_words = array(
	'strawberry' => trim( njc_opt( 'hero_word' ) ),
	'mango'      => trim( njc_opt( 'hero_word_mango' ) ),
	'mixed'      => trim( njc_opt( 'hero_word_mixed' ) ),
);
$njc_pink  = sanitize_hex_color( njc_opt( 'hero_color' ) );
$njc_gold  = sanitize_hex_color( njc_opt( 'hero_color_mango' ) );
$njc_green = sanitize_hex_color( njc_opt( 'hero_color_mixed' ) );
$njc_cta   = array(
	'size'       => 'lg',
	'icon_after' => 'arrow',
);
?>
<div id="top" data-njc-hero data-flavour="<?php echo esc_attr( njc_flavour() ); ?>" style="--strawberry:<?php echo esc_attr( $njc_pink ? $njc_pink : '#F2789B' ); ?>;--mango:<?php echo esc_attr( $njc_gold ? $njc_gold : '#FFCB47' ); ?>;--mixed:<?php echo esc_attr( $njc_green ? $njc_green : '#A8D86C' ); ?>">
	<?php njc_flavour_script(); ?>
	<div data-hero="backdrop" class="fixed inset-0 z-0 njc-hero-bg" aria-hidden="true">
		<div data-hero="word" class="njc-word">
			<?php foreach ( $njc_words as $njc_fruit => $njc_word ) : // --ems sizes the word so that any length fills the width. ?>
				<span data-only="<?php echo esc_attr( $njc_fruit ); ?>" style="--ems:<?php echo esc_attr( njc_word_width( $njc_word ) ); ?>"><?php echo esc_html( $njc_word ); ?></span>
			<?php endforeach; ?>
		</div>
		<div data-hero="stage" data-capture class="absolute inset-0 opacity-0 transition-opacity duration-1000"></div>
	</div>

	<section data-hero="track" aria-label="<?php echo esc_attr( njc_opt( 'name' ) ); ?> introduction" style="--len-m:4;--len-d:5" class="relative z-10 h-[calc(var(--len-m)*100svh)] md:h-[calc(var(--len-d)*100svh)] calm:h-svh md:calm:h-svh">
		<div class="sticky top-0 h-svh overflow-hidden">

			<div data-scene="intro" class="<?php echo esc_attr( $njc_panel ); ?> flex-col items-center justify-center pt-[34svh] portrait:pt-[15svh] portrait:calm:pt-header text-center calm:pt-header calm:gap-4 calm:pb-6 lg:calm:flex-row lg:calm:justify-center lg:calm:gap-12 lg:calm:text-left">
				<div class="flex flex-col items-center lg:calm:max-w-2xl lg:calm:items-start">
					<img src="<?php echo esc_url( njc_img( 'logo-512.webp' ) ); ?>" alt="" width="112" height="112" class="mb-6 hidden size-20 drop-shadow-lg lg:calm:block">
					<p class="sr-only"><?php echo esc_html( njc_opt( 'name' ) ); ?></p>
					<h1 class="max-w-4xl text-4xl leading-[1.05] font-bold text-heading sm:text-5xl lg:text-6xl lg:calm:text-7xl short:text-3xl <?php echo esc_attr( $njc_glow ); ?>"><?php echo esc_html( njc_opt( 'hero_headline' ) ); ?></h1>
					<p class="mt-5 text-lg font-medium text-heading min-[360px]:text-xl sm:text-2xl max-sm:calm:mt-3 short:mt-2 short:text-lg <?php echo esc_attr( $njc_glow ); ?>"><?php echo esc_html( njc_opt( 'hero_tagline' ) ); ?></p>
					<div class="mt-10 hidden calm:flex max-sm:calm:mt-6">
						<?php njc_the_button( '#best-sellers', njc_opt( 'hero_cta' ), $njc_cta ); ?>
					</div>
				</div>

				<?php // Lazy + hidden: only downloaded when the still version is shown. ?>
				<img data-only="strawberry" src="<?php echo esc_url( njc_img( 'hero-milkshake.webp' ) ); ?>" alt="A tall glass of strawberry milkshake topped with whipped cream, a fresh strawberry and a striped straw" width="793" height="1000" loading="lazy" class="hidden h-[34svh] w-auto object-contain calm:block max-lg:calm:order-first lg:calm:h-[68svh]">
				<img data-only="mango" src="<?php echo esc_url( njc_img( 'hero-mango.webp' ) ); ?>" alt="A tall glass of mango milkshake topped with whipped cream, a slice of mango and a striped straw" width="713" height="1000" loading="lazy" class="hidden h-[34svh] w-auto object-contain calm:block max-lg:calm:order-first lg:calm:h-[68svh]">
				<img data-only="mixed" src="<?php echo esc_url( njc_img( 'hero-mixed.webp' ) ); ?>" alt="A tall glass of mixed fruit juice with a slice of orange on the rim and a striped straw" width="714" height="1000" loading="lazy" class="hidden h-[34svh] w-auto object-contain calm:block max-lg:calm:order-first lg:calm:h-[68svh]">

				<div class="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-maroon calm:hidden short:hidden">
					<span class="text-sm font-medium">Scroll to explore</span>
					<span class="flex h-10 w-6 justify-center rounded-full border-2 border-maroon/70 pt-2" aria-hidden="true"><span class="h-2 w-1 animate-bounce rounded-full bg-maroon"></span></span>
				</div>
				<a href="#best-sellers" class="absolute right-6 bottom-9 hidden text-sm font-semibold text-maroon underline-offset-4 hover:text-deep-orange hover:underline sm:block calm:hidden sm:calm:hidden">Skip to menu ↓</a>
			</div>

			<?php foreach ( array( 'fall', 'splash', 'fill' ) as $njc_scene ) : ?>
				<div data-scene="<?php echo esc_attr( $njc_scene ); ?>" class="<?php echo esc_attr( $njc_panel ); ?> invisible items-end pb-24 opacity-0 sm:px-16 sm:pb-28 <?php echo 'splash' === $njc_scene ? 'justify-end text-right' : 'justify-start'; ?>">
					<p class="max-w-md text-4xl leading-tight font-bold text-heading sm:text-5xl <?php echo esc_attr( $njc_glow ); ?>"><?php if ( 'splash' === $njc_scene ) : ?><span data-only="strawberry mango"><?php echo esc_html( njc_opt( 'hero_splash' ) ); ?></span><span data-only="mixed"><?php echo esc_html( njc_opt( 'hero_splash_mixed' ) ); ?></span><?php else : ?><?php echo esc_html( njc_opt( 'hero_' . $njc_scene ) ); ?><?php endif; ?></p>
				</div>
			<?php endforeach; ?>

			<?php // Wide screens: headline left, button right, milkshake between them. Tall screens: both below it. ?>
			<div data-scene="reveal" class="<?php echo esc_attr( $njc_panel ); ?> invisible flex-col items-center justify-end gap-6 pb-24 text-center opacity-0 landscape:flex-row landscape:items-end landscape:justify-between landscape:px-[6vw] landscape:pb-[12svh] landscape:text-left">
				<h2 class="max-w-3xl text-4xl leading-tight font-bold text-heading landscape:max-w-[30vw] landscape:text-[clamp(1.5rem,4vw,3.75rem)] <?php echo esc_attr( $njc_glow ); ?>"><?php echo esc_html( njc_opt( 'hero_reveal' ) ); ?></h2>
				<?php njc_the_button( '#best-sellers', njc_opt( 'hero_cta' ), $njc_cta ); ?>
			</div>
		</div>
	</section>

	<div data-hero="loader" role="status" aria-live="polite" class="pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 njc-hero-bg transition-opacity duration-500 invisible opacity-0">
		<img src="<?php echo esc_url( njc_img( 'logo-512.webp' ) ); ?>" alt="" width="112" height="112" class="size-28 drop-shadow-lg motion-safe:animate-pulse">
		<p class="text-xl font-bold text-heading"><?php echo esc_html( njc_opt( 'name' ) ); ?></p>
		<div class="h-1.5 w-52 overflow-hidden rounded-full bg-saffron/20" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="<?php echo esc_attr( njc_opt( 'hero_loading' ) ); ?>">
			<div data-hero="bar" class="h-full rounded-full bg-saffron transition-[width] duration-300 ease-out" style="width:0"></div>
		</div>
		<p class="text-sm font-medium text-maroon"><span data-only="strawberry mango"><?php echo esc_html( njc_opt( 'hero_loading' ) ); ?></span><span data-only="mixed"><?php echo esc_html( njc_opt( 'hero_loading_mixed' ) ); ?></span></p>
	</div>
</div>
