<?php
/**
 * The static page template.
 *
 * @package MinimalPress
 * @since   1.0
 */

get_header();
?>

<main id="main" class="site-main page-main" role="main">

<?php
while ( have_posts() ) :
	the_post();
?>

	<article id="page-<?php the_ID(); ?>" <?php post_class( 'single-page' ); ?>>

		<header class="page-header-single">
			<h1 class="page-title-single"><?php the_title(); ?></h1>
		</header>

		<?php if ( has_post_thumbnail() ) : ?>
		<div class="single-featured-image">
			<?php the_post_thumbnail( 'full', array( 'loading' => 'eager' ) ); ?>
		</div>
		<?php endif; ?>

		<div class="single-content post-content">
			<?php
			the_content();

			wp_link_pages( array(
				'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'minimalpress' ),
				'after'  => '</div>',
			) );
			?>
		</div>

	</article>

	<?php
	if ( comments_open() || get_comments_number() ) :
		comments_template();
	endif;
	?>

<?php endwhile; ?>

</main><!-- #main -->

<?php
get_footer();
