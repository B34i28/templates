<?php
/**
 * The single post template.
 *
 * @package MinimalPress
 * @since   1.0
 */

get_header();
?>

<main id="main" class="site-main single-main" role="main">

<?php
while ( have_posts() ) :
	the_post();
?>

	<article id="post-<?php the_ID(); ?>" <?php post_class( 'single-post' ); ?>>

		<!-- Post Header -->
		<header class="single-header">
			<div class="single-header-inner">

				<div class="single-meta-top">
					<?php
					$minimalpress_categories = get_the_category();
					if ( ! empty( $minimalpress_categories ) ) :
					?>
						<div class="single-categories">
							<?php foreach ( $minimalpress_categories as $minimalpress_cat ) : ?>
								<a href="<?php echo esc_url( get_category_link( $minimalpress_cat->term_id ) ); ?>" class="category-badge">
									<?php echo esc_html( $minimalpress_cat->name ); ?>
								</a>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
				</div>

				<h1 class="single-title"><?php the_title(); ?></h1>

				<div class="single-meta">
					<div class="single-author-info">
						<?php echo get_avatar( get_the_author_meta( 'ID' ), 44 ); ?>
						<div class="author-meta-text">
							<span class="author-name">
								<a href="<?php echo esc_url( get_author_posts_url( get_the_author_meta( 'ID' ) ) ); ?>">
									<?php the_author(); ?>
								</a>
							</span>
							<span class="post-date-reading">
								<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
									<?php echo esc_html( get_the_date() ); ?>
								</time>
								<span class="meta-sep">&middot;</span>
								<?php
								$minimalpress_content = get_the_content();
								$minimalpress_word_count = str_word_count( wp_strip_all_tags( $minimalpress_content ) );
								$minimalpress_reading_time = max( 1, ceil( $minimalpress_word_count / 250 ) );
								printf(
									/* translators: %d: estimated reading time in minutes */
									esc_html( _n( '%d min read', '%d min read', $minimalpress_reading_time, 'minimalpress' ) ),
									(int) $minimalpress_reading_time
								);
								?>
							</span>
						</div>
					</div>
				</div>

			</div>
		</header>

		<!-- Featured Image -->
		<?php if ( has_post_thumbnail() ) : ?>
		<div class="single-featured-image">
			<?php the_post_thumbnail( 'full', array( 'loading' => 'eager' ) ); ?>
			<?php
			$minimalpress_caption = get_the_post_thumbnail_caption();
			if ( $minimalpress_caption ) :
			?>
				<figcaption class="featured-caption"><?php echo esc_html( $minimalpress_caption ); ?></figcaption>
			<?php endif; ?>
		</div>
		<?php endif; ?>

		<!-- Post Content -->
		<div class="single-content post-content">
			<?php
			the_content();

			wp_link_pages( array(
				'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'minimalpress' ),
				'after'  => '</div>',
			) );
			?>
		</div>

		<!-- Tags -->
		<?php
		$minimalpress_tags = get_the_tags();
		if ( $minimalpress_tags ) :
		?>
		<footer class="single-footer">
			<div class="post-tags">
				<span class="tags-label"><?php esc_html_e( 'Tagged:', 'minimalpress' ); ?></span>
				<?php foreach ( $minimalpress_tags as $minimalpress_tag ) : ?>
					<a href="<?php echo esc_url( get_tag_link( $minimalpress_tag->term_id ) ); ?>" class="tag-link" rel="tag">
						#<?php echo esc_html( $minimalpress_tag->name ); ?>
					</a>
				<?php endforeach; ?>
			</div>
		</footer>
		<?php endif; ?>

	</article><!-- .single-post -->

	<!-- Author Bio Box -->
	<?php
	$minimalpress_author_bio = get_the_author_meta( 'description' );
	if ( $minimalpress_author_bio ) :
	?>
	<aside class="author-bio-box">
		<div class="author-bio-inner">
			<div class="author-bio-avatar">
				<?php echo get_avatar( get_the_author_meta( 'ID' ), 80 ); ?>
			</div>
			<div class="author-bio-content">
				<h3 class="author-bio-name">
					<?php
					printf(
						/* translators: %s: author display name */
						esc_html__( 'Written by %s', 'minimalpress' ),
						esc_html( get_the_author() )
					);
					?>
				</h3>
				<p class="author-bio-description"><?php echo wp_kses_post( $minimalpress_author_bio ); ?></p>
				<a href="<?php echo esc_url( get_author_posts_url( get_the_author_meta( 'ID' ) ) ); ?>" class="author-bio-link">
					<?php esc_html_e( 'View all posts', 'minimalpress' ); ?>
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
						 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
						 stroke-linejoin="round" aria-hidden="true">
						<line x1="5" y1="12" x2="19" y2="12"/>
						<polyline points="12 5 19 12 12 19"/>
					</svg>
				</a>
			</div>
		</div>
	</aside>
	<?php endif; ?>

	<!-- Post Navigation -->
	<nav class="post-navigation" aria-label="<?php esc_attr_e( 'Post navigation', 'minimalpress' ); ?>">
		<div class="post-nav-inner">
			<?php
			$minimalpress_prev = get_previous_post();
			$minimalpress_next = get_next_post();
			?>

			<?php if ( $minimalpress_prev ) : ?>
			<a href="<?php echo esc_url( get_permalink( $minimalpress_prev ) ); ?>" class="post-nav-link post-nav-prev" rel="prev">
				<span class="post-nav-label">
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
						 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
						 stroke-linejoin="round" aria-hidden="true">
						<line x1="19" y1="12" x2="5" y2="12"/>
						<polyline points="12 19 5 12 12 5"/>
					</svg>
					<?php esc_html_e( 'Previous', 'minimalpress' ); ?>
				</span>
				<span class="post-nav-title"><?php echo esc_html( get_the_title( $minimalpress_prev ) ); ?></span>
			</a>
			<?php endif; ?>

			<?php if ( $minimalpress_next ) : ?>
			<a href="<?php echo esc_url( get_permalink( $minimalpress_next ) ); ?>" class="post-nav-link post-nav-next" rel="next">
				<span class="post-nav-label">
					<?php esc_html_e( 'Next', 'minimalpress' ); ?>
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
						 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
						 stroke-linejoin="round" aria-hidden="true">
						<line x1="5" y1="12" x2="19" y2="12"/>
						<polyline points="12 5 19 12 12 19"/>
					</svg>
				</span>
				<span class="post-nav-title"><?php echo esc_html( get_the_title( $minimalpress_next ) ); ?></span>
			</a>
			<?php endif; ?>
		</div>
	</nav>

	<!-- Comments -->
	<?php
	if ( comments_open() || get_comments_number() ) :
		comments_template();
	endif;
	?>

	<!-- Related Posts -->
	<?php
	$minimalpress_related = minimalpress_related_posts( get_the_ID(), 3 );
	if ( $minimalpress_related->have_posts() ) :
	?>
	<aside class="related-posts">
		<h2 class="related-title"><?php esc_html_e( 'You might also like', 'minimalpress' ); ?></h2>
		<div class="related-grid">
			<?php
			while ( $minimalpress_related->have_posts() ) :
				$minimalpress_related->the_post();
			?>
			<a href="<?php the_permalink(); ?>" class="related-card">
				<?php if ( has_post_thumbnail() ) : ?>
					<div class="related-card-thumbnail">
						<?php the_post_thumbnail( 'minimalpress-card', array( 'loading' => 'lazy' ) ); ?>
					</div>
				<?php endif; ?>
				<div class="related-card-content">
					<h3 class="related-card-title"><?php the_title(); ?></h3>
					<time class="related-card-date" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
						<?php echo esc_html( get_the_date() ); ?>
					</time>
				</div>
			</a>
			<?php endwhile; ?>
		</div>
	</aside>
	<?php
	wp_reset_postdata();
	endif;
	?>

<?php endwhile; ?>

</main><!-- #main -->

<?php
get_footer();
