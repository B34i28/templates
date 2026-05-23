<?php
/**
 * The main template file — blog listing / home.
 *
 * @package MinimalPress
 * @since   1.0
 */

get_header();
?>

<main id="main" class="site-main" role="main">

	<div class="content-area <?php echo is_active_sidebar( 'sidebar-1' ) ? 'has-sidebar' : ''; ?>">

		<div class="posts-container">

			<?php if ( is_home() && ! is_paged() ) : ?>
				<header class="page-header">
					<h1 class="page-title"><?php esc_html_e( 'Latest Stories', 'minimalpress' ); ?></h1>
					<p class="page-subtitle"><?php esc_html_e( 'Thoughts, ideas, and perspectives.', 'minimalpress' ); ?></p>
				</header>
			<?php endif; ?>

			<?php if ( have_posts() ) : ?>

				<div class="posts-grid">
					<?php
					while ( have_posts() ) :
						the_post();
					?>

					<article id="post-<?php the_ID(); ?>" <?php post_class( 'post-card' ); ?>>

						<?php if ( has_post_thumbnail() ) : ?>
						<a href="<?php the_permalink(); ?>" class="post-card-thumbnail" aria-hidden="true" tabindex="-1">
							<?php the_post_thumbnail( 'minimalpress-card', array( 'loading' => 'lazy' ) ); ?>
						</a>
						<?php endif; ?>

						<div class="post-card-content">
							<div class="post-card-meta">
								<span class="post-card-category">
									<?php
									$minimalpress_categories = get_the_category();
									if ( ! empty( $minimalpress_categories ) ) {
										echo '<a href="' . esc_url( get_category_link( $minimalpress_categories[0]->term_id ) ) . '">'
											. esc_html( $minimalpress_categories[0]->name ) . '</a>';
									}
									?>
								</span>
								<span class="meta-sep">&middot;</span>
								<time class="post-card-date" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
									<?php echo esc_html( get_the_date() ); ?>
								</time>
							</div>

							<h2 class="post-card-title">
								<a href="<?php the_permalink(); ?>">
									<?php the_title(); ?>
								</a>
							</h2>

							<div class="post-card-excerpt">
								<?php the_excerpt(); ?>
							</div>

							<div class="post-card-footer">
								<div class="post-card-author">
									<?php echo get_avatar( get_the_author_meta( 'ID' ), 32 ); ?>
									<span class="author-name">
										<?php the_author(); ?>
									</span>
								</div>
								<a href="<?php the_permalink(); ?>" class="read-more-link">
									<?php esc_html_e( 'Read More', 'minimalpress' ); ?>
									<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
										 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
										 stroke-linejoin="round" aria-hidden="true">
										<line x1="5" y1="12" x2="19" y2="12"/>
										<polyline points="12 5 19 12 12 19"/>
									</svg>
								</a>
							</div>
						</div>

					</article>

					<?php endwhile; ?>
				</div><!-- .posts-grid -->

				<nav class="pagination" aria-label="<?php esc_attr_e( 'Posts navigation', 'minimalpress' ); ?>">
					<?php
					the_posts_pagination( array(
						'mid_size'  => 2,
						'prev_text' => sprintf(
							'<span aria-hidden="true">&laquo;</span> <span class="screen-reader-text">%s</span>',
							esc_html__( 'Previous page', 'minimalpress' )
						),
						'next_text' => sprintf(
							'<span class="screen-reader-text">%s</span> <span aria-hidden="true">&raquo;</span>',
							esc_html__( 'Next page', 'minimalpress' )
						),
					) );
					?>
				</nav>

			<?php else : ?>

				<div class="no-results">
					<h2><?php esc_html_e( 'Nothing Found', 'minimalpress' ); ?></h2>
					<p><?php esc_html_e( 'It seems we can&rsquo;t find what you&rsquo;re looking for. Perhaps a search might help.', 'minimalpress' ); ?></p>
					<?php get_search_form(); ?>
				</div>

			<?php endif; ?>

		</div><!-- .posts-container -->

		<?php if ( is_active_sidebar( 'sidebar-1' ) ) : ?>
			<?php get_sidebar(); ?>
		<?php endif; ?>

	</div><!-- .content-area -->

</main><!-- #main -->

<?php
get_footer();
