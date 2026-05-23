<?php
/**
 * MinimalPress Theme Functions
 *
 * @package MinimalPress
 * @since   1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MINIMALPRESS_VERSION', '1.0' );

/* --------------------------------------------------------------------------
 * 1. Theme Setup
 * ----------------------------------------------------------------------- */

function minimalpress_setup() {

	// Make the theme available for translation.
	load_theme_textdomain( 'minimalpress', get_template_directory() . '/languages' );

	// Let WordPress manage the document title.
	add_theme_support( 'title-tag' );

	// Enable post thumbnails.
	add_theme_support( 'post-thumbnails' );
	set_post_thumbnail_size( 1200, 630, true );
	add_image_size( 'minimalpress-card', 800, 450, true );

	// HTML5 support.
	add_theme_support( 'html5', array(
		'search-form',
		'comment-form',
		'comment-list',
		'gallery',
		'caption',
		'style',
		'script',
		'navigation-widgets',
	) );

	// Custom logo.
	add_theme_support( 'custom-logo', array(
		'height'      => 60,
		'width'       => 240,
		'flex-height' => true,
		'flex-width'  => true,
	) );

	// Post formats.
	add_theme_support( 'post-formats', array(
		'aside',
		'gallery',
		'link',
		'image',
		'quote',
		'video',
		'audio',
	) );

	// Responsive embeds.
	add_theme_support( 'responsive-embeds' );

	// Wide / full alignment for Gutenberg blocks.
	add_theme_support( 'align-wide' );

	// Editor styles.
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/editor-style.css' );

	// Block styles.
	add_theme_support( 'wp-block-styles' );

	// Custom editor colour palette.
	add_theme_support( 'editor-color-palette', array(
		array(
			'name'  => __( 'Off‑White', 'minimalpress' ),
			'slug'  => 'off-white',
			'color' => '#FAFAF8',
		),
		array(
			'name'  => __( 'Dark Slate', 'minimalpress' ),
			'slug'  => 'dark-slate',
			'color' => '#1C1C1E',
		),
		array(
			'name'  => __( 'Teal Accent', 'minimalpress' ),
			'slug'  => 'teal-accent',
			'color' => '#0D9488',
		),
		array(
			'name'  => __( 'Light Grey', 'minimalpress' ),
			'slug'  => 'light-grey',
			'color' => '#E8E8E4',
		),
		array(
			'name'  => __( 'Mid Grey', 'minimalpress' ),
			'slug'  => 'mid-grey',
			'color' => '#6B7280',
		),
	) );

	// Custom editor font sizes.
	add_theme_support( 'editor-font-sizes', array(
		array(
			'name' => __( 'Small', 'minimalpress' ),
			'slug' => 'small',
			'size' => 14,
		),
		array(
			'name' => __( 'Normal', 'minimalpress' ),
			'slug' => 'normal',
			'size' => 18,
		),
		array(
			'name' => __( 'Large', 'minimalpress' ),
			'slug' => 'large',
			'size' => 22,
		),
		array(
			'name' => __( 'Huge', 'minimalpress' ),
			'slug' => 'huge',
			'size' => 28,
		),
	) );

	// Register navigation menus.
	register_nav_menus( array(
		'primary' => __( 'Primary Menu', 'minimalpress' ),
		'footer'  => __( 'Footer Menu', 'minimalpress' ),
	) );
}
add_action( 'after_setup_theme', 'minimalpress_setup' );

/* --------------------------------------------------------------------------
 * 2. Register Sidebars / Widget Areas
 * ----------------------------------------------------------------------- */

function minimalpress_widgets_init() {

	register_sidebar( array(
		'name'          => __( 'Main Sidebar', 'minimalpress' ),
		'id'            => 'sidebar-1',
		'description'   => __( 'Widgets in this area will be shown on the blog and archive pages.', 'minimalpress' ),
		'before_widget' => '<div id="%1$s" class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h3 class="widget-title">',
		'after_title'   => '</h3>',
	) );

	register_sidebar( array(
		'name'          => __( 'Footer Column 1', 'minimalpress' ),
		'id'            => 'footer-1',
		'description'   => __( 'First footer widget column.', 'minimalpress' ),
		'before_widget' => '<div id="%1$s" class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h3 class="widget-title">',
		'after_title'   => '</h3>',
	) );

	register_sidebar( array(
		'name'          => __( 'Footer Column 2', 'minimalpress' ),
		'id'            => 'footer-2',
		'description'   => __( 'Second footer widget column.', 'minimalpress' ),
		'before_widget' => '<div id="%1$s" class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h3 class="widget-title">',
		'after_title'   => '</h3>',
	) );
}
add_action( 'widgets_init', 'minimalpress_widgets_init' );

/* --------------------------------------------------------------------------
 * 3. Enqueue Styles & Scripts
 * ----------------------------------------------------------------------- */

function minimalpress_scripts() {

	// Google Fonts — Lora + Source Sans 3.
	wp_enqueue_style(
		'minimalpress-google-fonts',
		'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Source+Sans+3:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap',
		array(),
		null
	);

	// Main stylesheet.
	wp_enqueue_style(
		'minimalpress-style',
		get_template_directory_uri() . '/assets/css/main.css',
		array( 'minimalpress-google-fonts' ),
		MINIMALPRESS_VERSION
	);

	// Theme default style.css (required by WP).
	wp_enqueue_style(
		'minimalpress-base',
		get_stylesheet_uri(),
		array( 'minimalpress-style' ),
		MINIMALPRESS_VERSION
	);

	// Main script.
	wp_enqueue_script(
		'minimalpress-main',
		get_template_directory_uri() . '/assets/js/main.js',
		array(),
		MINIMALPRESS_VERSION,
		true
	);

	// Comment reply script.
	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'minimalpress_scripts' );

/* --------------------------------------------------------------------------
 * 4. Enqueue Editor Styles (Gutenberg)
 * ----------------------------------------------------------------------- */

function minimalpress_editor_assets() {
	wp_enqueue_style(
		'minimalpress-editor-fonts',
		'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Source+Sans+3:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap',
		array(),
		null
	);
}
add_action( 'enqueue_block_editor_assets', 'minimalpress_editor_assets' );

/* --------------------------------------------------------------------------
 * 5. Custom Excerpt Length & More Text
 * ----------------------------------------------------------------------- */

function minimalpress_excerpt_length( $length ) {
	return 30;
}
add_filter( 'excerpt_length', 'minimalpress_excerpt_length' );

function minimalpress_excerpt_more( $more ) {
	return '&hellip;';
}
add_filter( 'excerpt_more', 'minimalpress_excerpt_more' );

/* --------------------------------------------------------------------------
 * 6. Custom Body Classes
 * ----------------------------------------------------------------------- */

function minimalpress_body_classes( $classes ) {
	if ( ! is_active_sidebar( 'sidebar-1' ) || is_singular() ) {
		$classes[] = 'no-sidebar';
	}
	if ( is_singular() ) {
		$classes[] = 'singular';
	}
	return $classes;
}
add_filter( 'body_class', 'minimalpress_body_classes' );

/* --------------------------------------------------------------------------
 * 7. Pingback Header
 * ----------------------------------------------------------------------- */

function minimalpress_pingback_header() {
	if ( is_singular() && pings_open() ) {
		printf( '<link rel="pingback" href="%s">', esc_url( get_bloginfo( 'pingback_url' ) ) );
	}
}
add_action( 'wp_head', 'minimalpress_pingback_header' );

/* --------------------------------------------------------------------------
 * 8. Comment Walker is not needed — we rely on WP core HTML5 comment list.
 * ----------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
 * 9. Related Posts Helper (used in single.php)
 * ----------------------------------------------------------------------- */

function minimalpress_related_posts( $post_id, $count = 3 ) {

	$categories = get_the_category( $post_id );

	if ( empty( $categories ) ) {
		return new WP_Query();
	}

	$cat_ids = wp_list_pluck( $categories, 'term_id' );

	return new WP_Query( array(
		'category__in'        => $cat_ids,
		'post__not_in'        => array( $post_id ),
		'posts_per_page'      => $count,
		'ignore_sticky_posts' => 1,
		'no_found_rows'       => true,
	) );
}
