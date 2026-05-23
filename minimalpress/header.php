<?php
/**
 * The header template.
 *
 * @package MinimalPress
 * @since   1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>

<?php
if ( function_exists( 'wp_body_open' ) ) {
	wp_body_open();
}
?>

<a class="skip-link screen-reader-text" href="#primary">
	<?php esc_html_e( 'Skip to content', 'minimalpress' ); ?>
</a>

<header id="site-header" class="site-header" role="banner">
	<div class="header-inner">

		<!-- Site Branding -->
		<div class="site-branding">
			<?php if ( has_custom_logo() ) : ?>
				<div class="site-logo"><?php the_custom_logo(); ?></div>
			<?php endif; ?>

			<div class="site-identity">
				<?php if ( is_front_page() && is_home() ) : ?>
					<h1 class="site-title">
						<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
							<?php bloginfo( 'name' ); ?>
						</a>
					</h1>
				<?php else : ?>
					<p class="site-title">
						<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
							<?php bloginfo( 'name' ); ?>
						</a>
					</p>
				<?php endif; ?>

				<?php
				$minimalpress_description = get_bloginfo( 'description', 'display' );
				if ( $minimalpress_description || is_customize_preview() ) :
				?>
					<p class="site-description"><?php echo esc_html( $minimalpress_description ); ?></p>
				<?php endif; ?>
			</div>
		</div>

		<!-- Primary Navigation -->
		<nav id="site-navigation" class="main-navigation" role="navigation"
			 aria-label="<?php esc_attr_e( 'Primary Menu', 'minimalpress' ); ?>">

			<?php
			wp_nav_menu( array(
				'theme_location' => 'primary',
				'menu_id'        => 'primary-menu',
				'container'      => false,
				'fallback_cb'    => false,
				'depth'          => 2,
			) );
			?>
		</nav>

		<!-- Header Actions -->
		<div class="header-actions">
			<!-- Search Toggle -->
			<button class="search-toggle" aria-label="<?php esc_attr_e( 'Open search', 'minimalpress' ); ?>"
					aria-expanded="false">
				<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
					 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
					 stroke-linejoin="round" aria-hidden="true">
					<circle cx="11" cy="11" r="8"/>
					<line x1="21" y1="21" x2="16.65" y2="16.65"/>
				</svg>
			</button>

			<!-- Mobile Menu Toggle -->
			<button class="menu-toggle" aria-label="<?php esc_attr_e( 'Open menu', 'minimalpress' ); ?>"
					aria-expanded="false" aria-controls="site-navigation">
				<span class="hamburger">
					<span class="hamburger-line"></span>
					<span class="hamburger-line"></span>
					<span class="hamburger-line"></span>
				</span>
			</button>
		</div>

	</div><!-- .header-inner -->

	<!-- Search Overlay -->
	<div class="search-overlay" aria-hidden="true">
		<div class="search-overlay-inner">
			<?php get_search_form(); ?>
			<button class="search-close" aria-label="<?php esc_attr_e( 'Close search', 'minimalpress' ); ?>">
				<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
					 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
					 stroke-linejoin="round" aria-hidden="true">
					<line x1="18" y1="6" x2="6" y2="18"/>
					<line x1="6" y1="6" x2="18" y2="18"/>
				</svg>
			</button>
		</div>
	</div>

</header><!-- #site-header -->

<div id="primary" class="site-content">
