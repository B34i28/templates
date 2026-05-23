<?php
/**
 * Comments template.
 *
 * @package MinimalPress
 * @since   1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Don't load if the post is password-protected without the password entered.
if ( post_password_required() ) {
	return;
}
?>

<section id="comments" class="comments-area" aria-label="<?php esc_attr_e( 'Comments', 'minimalpress' ); ?>">

	<?php if ( have_comments() ) : ?>

		<h2 class="comments-title">
			<?php
			$minimalpress_comment_count = get_comments_number();
			printf(
				/* translators: 1: number of comments, 2: post title */
				esc_html( _nx(
					'%1$s Comment on &ldquo;%2$s&rdquo;',
					'%1$s Comments on &ldquo;%2$s&rdquo;',
					$minimalpress_comment_count,
					'comments title',
					'minimalpress'
				) ),
				number_format_i18n( $minimalpress_comment_count ),
				'<span>' . wp_kses_post( get_the_title() ) . '</span>'
			);
			?>
		</h2>

		<ol class="comment-list">
			<?php
			wp_list_comments( array(
				'style'       => 'ol',
				'short_ping'  => true,
				'avatar_size' => 48,
			) );
			?>
		</ol>

		<?php
		the_comments_navigation( array(
			'prev_text' => esc_html__( '&laquo; Older Comments', 'minimalpress' ),
			'next_text' => esc_html__( 'Newer Comments &raquo;', 'minimalpress' ),
		) );
		?>

	<?php endif; ?>

	<?php if ( ! comments_open() && get_comments_number() && post_type_supports( get_post_type(), 'comments' ) ) : ?>
		<p class="no-comments"><?php esc_html_e( 'Comments are closed.', 'minimalpress' ); ?></p>
	<?php endif; ?>

	<?php
	comment_form( array(
		'title_reply'        => esc_html__( 'Leave a Reply', 'minimalpress' ),
		'title_reply_before' => '<h3 id="reply-title" class="comment-reply-title">',
		'title_reply_after'  => '</h3>',
	) );
	?>

</section><!-- #comments -->
