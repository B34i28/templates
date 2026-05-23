/**
 * MinimalPress — Main JavaScript
 *
 * Mobile menu toggle, sticky header, back-to-top,
 * smooth scroll, search overlay, and accessibility helpers.
 *
 * @package MinimalPress
 * @since   1.0
 */

( function () {
	'use strict';

	/* ------------------------------------------------------------------
	 * Utility — throttle helper
	 * ---------------------------------------------------------------- */
	function throttle( fn, wait ) {
		var lastTime = 0;
		return function () {
			var now = Date.now();
			if ( now - lastTime >= wait ) {
				lastTime = now;
				fn.apply( this, arguments );
			}
		};
	}

	/* ------------------------------------------------------------------
	 * DOM references
	 * ---------------------------------------------------------------- */
	var menuToggle     = document.querySelector( '.menu-toggle' );
	var navigation     = document.getElementById( 'site-navigation' );
	var siteHeader     = document.getElementById( 'site-header' );
	var backToTop      = document.getElementById( 'back-to-top' );
	var searchToggle   = document.querySelector( '.search-toggle' );
	var searchOverlay  = document.querySelector( '.search-overlay' );
	var searchClose    = document.querySelector( '.search-close' );
	var searchField    = searchOverlay ? searchOverlay.querySelector( '.search-field' ) : null;

	/* ------------------------------------------------------------------
	 * 1. Mobile Menu Toggle
	 * ---------------------------------------------------------------- */
	if ( menuToggle && navigation ) {
		menuToggle.addEventListener( 'click', function () {
			var isOpen = menuToggle.getAttribute( 'aria-expanded' ) === 'true';

			menuToggle.setAttribute( 'aria-expanded', String( ! isOpen ) );
			navigation.classList.toggle( 'is-open', ! isOpen );
			document.body.classList.toggle( 'menu-open', ! isOpen );

			// Update label
			menuToggle.setAttribute(
				'aria-label',
				isOpen ? 'Open menu' : 'Close menu'
			);
		} );
	}

	/* ------------------------------------------------------------------
	 * 2. Sticky Header — add class on scroll
	 * ---------------------------------------------------------------- */
	if ( siteHeader ) {
		var handleScroll = throttle( function () {
			var scrollY = window.scrollY || window.pageYOffset;

			// Scrolled class
			siteHeader.classList.toggle( 'is-scrolled', scrollY > 10 );

			// Back to top visibility
			if ( backToTop ) {
				backToTop.classList.toggle( 'is-visible', scrollY > 400 );
			}
		}, 100 );

		window.addEventListener( 'scroll', handleScroll, { passive: true } );

		// Initial state
		handleScroll();
	}

	/* ------------------------------------------------------------------
	 * 3. Back to Top
	 * ---------------------------------------------------------------- */
	if ( backToTop ) {
		backToTop.addEventListener( 'click', function () {
			window.scrollTo( { top: 0, behavior: 'smooth' } );
		} );
	}

	/* ------------------------------------------------------------------
	 * 4. Search Overlay
	 * ---------------------------------------------------------------- */
	function openSearch() {
		if ( searchOverlay ) {
			searchOverlay.setAttribute( 'aria-hidden', 'false' );
			document.body.classList.add( 'menu-open' );
			if ( searchField ) {
				setTimeout( function () {
					searchField.focus();
				}, 200 );
			}
		}
	}

	function closeSearch() {
		if ( searchOverlay ) {
			searchOverlay.setAttribute( 'aria-hidden', 'true' );
			document.body.classList.remove( 'menu-open' );
			if ( searchToggle ) {
				searchToggle.focus();
			}
		}
	}

	if ( searchToggle ) {
		searchToggle.addEventListener( 'click', function () {
			var isHidden = searchOverlay.getAttribute( 'aria-hidden' ) !== 'false';
			if ( isHidden ) {
				openSearch();
			} else {
				closeSearch();
			}
		} );
	}

	if ( searchClose ) {
		searchClose.addEventListener( 'click', closeSearch );
	}

	// Close search on click outside the inner box
	if ( searchOverlay ) {
		searchOverlay.addEventListener( 'click', function ( e ) {
			if ( e.target === searchOverlay ) {
				closeSearch();
			}
		} );
	}

	/* ------------------------------------------------------------------
	 * 5. Smooth Scroll for Anchor Links
	 * ---------------------------------------------------------------- */
	document.querySelectorAll( 'a[href^="#"]' ).forEach( function ( anchor ) {
		anchor.addEventListener( 'click', function ( e ) {
			var targetId = this.getAttribute( 'href' );
			if ( targetId && targetId.length > 1 ) {
				var targetEl = document.querySelector( targetId );
				if ( targetEl ) {
					e.preventDefault();
					targetEl.scrollIntoView( { behavior: 'smooth', block: 'start' } );

					// Update focus for accessibility
					targetEl.setAttribute( 'tabindex', '-1' );
					targetEl.focus( { preventScroll: true } );
				}
			}
		} );
	} );

	/* ------------------------------------------------------------------
	 * 6. Accessibility — ESC key handling
	 * ---------------------------------------------------------------- */
	document.addEventListener( 'keydown', function ( e ) {
		if ( e.key === 'Escape' || e.keyCode === 27 ) {

			// Close mobile menu
			if ( navigation && navigation.classList.contains( 'is-open' ) ) {
				menuToggle.setAttribute( 'aria-expanded', 'false' );
				navigation.classList.remove( 'is-open' );
				document.body.classList.remove( 'menu-open' );
				menuToggle.setAttribute( 'aria-label', 'Open menu' );
				menuToggle.focus();
			}

			// Close search overlay
			if ( searchOverlay && searchOverlay.getAttribute( 'aria-hidden' ) === 'false' ) {
				closeSearch();
			}
		}
	} );

	/* ------------------------------------------------------------------
	 * 7. Focus Trap for Search Overlay (a11y)
	 * ---------------------------------------------------------------- */
	if ( searchOverlay ) {
		searchOverlay.addEventListener( 'keydown', function ( e ) {
			if ( e.key !== 'Tab' ) {
				return;
			}

			var focusable = searchOverlay.querySelectorAll(
				'input, button, [href], [tabindex]:not([tabindex="-1"])'
			);

			if ( focusable.length === 0 ) {
				return;
			}

			var first = focusable[0];
			var last  = focusable[ focusable.length - 1 ];

			if ( e.shiftKey ) {
				if ( document.activeElement === first ) {
					e.preventDefault();
					last.focus();
				}
			} else {
				if ( document.activeElement === last ) {
					e.preventDefault();
					first.focus();
				}
			}
		} );
	}

} )();
