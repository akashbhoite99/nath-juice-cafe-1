<?php
/**
 * Credits page (slug "credits"). Lists the stock photos still in use: once an
 * item gets its own photo in wp-admin, its credit disappears by itself.
 */

defined( 'ABSPATH' ) || exit;

$njc_credits = array_column( njc_seed( 'photo-credits' ), null, 'item' );
$njc_link    = 'font-medium text-deep-orange-ink underline underline-offset-2 hover:text-maroon';

get_header();
?>
<div class="mx-auto w-full max-w-3xl px-5 pt-[calc(var(--spacing-header)+3rem)] pb-20 sm:px-8">
	<h1 class="text-4xl font-bold text-heading"><?php the_title(); ?></h1>
	<p class="mt-4 text-charcoal/80">Thank you to the photographers whose openly licensed work appears on this site. Menu photos come from Unsplash and Pexels and were cropped and resized to fit the menu cards.</p>
	<h2 class="mt-12 text-2xl font-bold text-heading">Menu photos</h2>
	<ul class="mt-4 divide-y divide-saffron/15">
		<?php
		foreach ( njc_menu() as $njc_item ) :
			if ( ! isset( $njc_credits[ $njc_item['stock'] ] ) ) {
				continue;
			}
			$njc_c = $njc_credits[ $njc_item['stock'] ];
			?>
			<li class="py-3 text-sm leading-relaxed text-charcoal/85">
				<span class="font-semibold text-heading"><?php echo esc_html( $njc_item['name'] ); ?>:</span>
				Photo by <a href="<?php echo esc_url( $njc_c['authorUrl'] ); ?>" target="_blank" rel="noopener noreferrer" class="<?php echo esc_attr( $njc_link ); ?>"><?php echo esc_html( $njc_c['author'] ); ?></a>
				on <a href="<?php echo esc_url( $njc_c['url'] ); ?>" target="_blank" rel="noopener noreferrer" class="<?php echo esc_attr( $njc_link ); ?>"><?php echo esc_html( $njc_c['source'] ); ?></a>
				(<a href="<?php echo esc_url( $njc_c['licenceUrl'] ); ?>" target="_blank" rel="noopener noreferrer license" class="<?php echo esc_attr( $njc_link ); ?>"><?php echo esc_html( $njc_c['licence'] ); ?></a>)
			</li>
		<?php endforeach; ?>
	</ul>
	<p class="mt-12"><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="<?php echo esc_attr( $njc_link ); ?>">← Back to the home page</a></p>
</div>
<?php
get_footer();
