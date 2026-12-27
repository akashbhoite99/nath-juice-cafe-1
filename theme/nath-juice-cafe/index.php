<?php
/** Every page except the home page: ordinary pages, posts, search and "not found". */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div class="mx-auto w-full max-w-3xl px-5 pt-[calc(var(--spacing-header)+3rem)] pb-20 sm:px-8">
	<?php if ( have_posts() ) : ?>
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<article <?php post_class( 'mb-14' ); ?>>
				<h1 class="text-4xl font-bold text-heading">
					<?php if ( is_singular() ) : ?>
						<?php the_title(); ?>
					<?php else : ?>
						<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
					<?php endif; ?>
				</h1>
				<div class="njc-prose mt-6 leading-relaxed">
					<?php
					if ( is_singular() ) {
						the_content();
						wp_link_pages();
					} else {
						the_excerpt();
					}
					?>
				</div>
			</article>
		<?php endwhile; ?>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<h1 class="text-4xl font-bold text-heading">Page not found</h1>
		<p class="mt-4 mb-8">Sorry, there is nothing here. The menu is on the home page.</p>
		<?php njc_the_button( home_url( '/' ), 'Go to the home page' ); ?>
	<?php endif; ?>
</div>
<?php
get_footer();
