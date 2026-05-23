<?php
/**
 * The footer template.
 *
 * @package MinimalPress
 * @since   1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>

</div><!-- #primary .site-content -->

<footer id="site-footer" class="site-footer" role="contentinfo">

	<?php if ( is_active_sidebar( 'footer-1' ) || is_active_sidebar( 'footer-2' ) ) : ?>
	<div class="footer-widgets">
		<div class="footer-widgets-inner">
			<div class="footer-column">
				<?php dynamic_sidebar( 'footer-1' ); ?>
			</div>
			<div class="footer-column">
				<?php dynamic_sidebar( 'footer-2' ); ?>
			</div>
		</div>
	</div>
	<?php endif; ?>

	<div class="footer-bottom">
		<div class="footer-bottom-inner">

			<?php if ( has_nav_menu( 'footer' ) ) : ?>
			<nav class="footer-navigation" aria-label="<?php esc_attr_e( 'Footer Menu', 'minimalpress' ); ?>">
				<?php
				wp_nav_menu( array(
					'theme_location' => 'footer',
					'menu_id'        => 'footer-menu',
					'container'      => false,
					'depth'          => 1,
					'fallback_cb'    => false,
				) );
				?>
			</nav>
			<?php endif; ?>

			<div class="footer-info">
				<p class="copyright">
					<?php
					printf(
						/* translators: 1: current year, 2: site name */
						esc_html__( '&copy; %1$s %2$s. All rights reserved.', 'minimalpress' ),
						esc_html( date_i18n( 'Y' ) ),
						esc_html( get_bloginfo( 'name' ) )
					);
					?>
				</p>
				<p class="theme-credit">
					<?php
					printf(
						/* translators: %s: theme name link */
						esc_html__( 'Theme: %s', 'minimalpress' ),
						'<a href="https://minimalpress.developer.dev" rel="noopener">MinimalPress</a>'
					);
					?>
				</p>
			</div>

		</div>
	</div>

</footer><!-- #site-footer -->

<!-- Back to Top -->
<button id="back-to-top" class="back-to-top" aria-label="<?php esc_attr_e( 'Back to top', 'minimalpress' ); ?>">
	<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
		 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
		 stroke-linejoin="round" aria-hidden="true">
		<polyline points="18 15 12 9 6 15"/>
	</svg>
</button>

<?php wp_footer(); ?>

</body>
</html>
