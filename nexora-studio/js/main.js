/**
 * NEXORA STUDIO — SITE CORE JAVASCRIPT
 * Includes:
 * 1. Project Database & Modal System
 * 2. Responsive Navigation & Mobile Menu
 * 3. Persistent Dark Mode Toggle
 * 4. Intersection Observer Scroll Reveal
 * 5. Scroll Progress Bar
 * 6. Services Accordion Mechanics
 * 7. Portfolio Filter Animations
 * 8. Case Study Modal Focus Trap & Esc Listener
 * 9. Testimonial Slideshow Auto-Rotator (Hover-Pause)
 * 10. Contact Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Project Database for Modals
     ========================================================================== */
  const PROJECTS_DATABASE = {
    'proj-1': {
      title: 'Aether Rebrand',
      tag: 'BRANDING',
      client: 'Aether Systems Inc.',
      service: 'Visual Identity, Brand Strategy',
      date: 'Q1 2026',
      graphicClass: 'bg-gradient-1',
      stamp: 'AETHER',
      deliverables: ['Brand Audit', 'Identity Design', 'Typographic Specs', 'Brand Guidelines'],
      description1: 'Aether requested a comprehensive brand realignment to support their expansion into cloud-native intelligence platforms. We replaced their legacy tech motifs with a layout focused on bold grid lines, editorial letter spacing, and a strict monochrome palette highlighted by clinical crimson offsets.',
      description2: 'By designing a robust style system across their platform assets and physical guidelines, we structured a visual presence that conveys authority. The project results yielded a unified design language that scaled across three product groups and established a distinctive identity in their commercial sector.',
      quote: '“Nexora Studio established a design signature that immediately repositioned us in the market. The clarity of their typographic rules is unmatched.”',
      author: 'Clara Vance, Founder of Aether'
    },
    'proj-2': {
      title: 'Kinetic Journal',
      tag: 'WEB DESIGN',
      client: 'Kinetic Publishing',
      service: 'Web Design, Interaction Architecture',
      date: 'Dec 2025',
      graphicClass: 'bg-gradient-2',
      stamp: 'JOURNAL',
      deliverables: ['Layout Prototypes', 'Performance Engineering', 'Asymmetric Design', 'CMS Integration'],
      description1: 'Kinetic Journal is a leading contemporary arts archive. They required a fast-loading digital reading interface that felt like a premium physical magazine. We focused on massive typography, layout asymmetry, and minimal, high-contrast layouts.',
      description2: 'We built a custom rendering layout optimized for speed and editorial flow. Dynamic scroll reveals highlight the textual elements without distracting from readability. Image loading was custom-optimized, resulting in page loads of under 0.8 seconds and a substantial increase in session times.',
      quote: '“Our readers value visual detail. Nexora crafted an experience that honors the layout principles of physical publishing while maximizing digital efficiency.”',
      author: 'Marcus Sterling, Director of Product'
    },
    'proj-3': {
      title: 'Chronos Time App',
      tag: 'UI/UX APP',
      client: 'Chronos Lab',
      service: 'UI/UX Architecture, iOS Design',
      date: 'Oct 2025',
      graphicClass: 'bg-gradient-3',
      stamp: 'CHRONOS',
      deliverables: ['iOS UI Architecture', 'Micro-Interactions', 'Dark Mode Strategy', 'User Testing'],
      description1: 'Chronos is a minimal calendar and productivity app designed to reduce cognitive noise. The project required a brutalist mobile interface built around essential actions and custom typography.',
      description2: 'We created custom spacing metrics and structural lines to present dates and milestones with absolute clarity. Transition interactions were kept subtle, emphasizing page-level changes and functional speed, leading to high user retention rates during testing.',
      quote: '“By eliminating typical interface clutter, Nexora designed an interface that makes organizing schedules feel focused and deliberate.”',
      author: 'Elena Rostova, Lead Designer'
    },
    'proj-4': {
      title: 'Lumen Archive',
      tag: 'WEB DESIGN',
      client: 'Lumen Foundation',
      service: 'Responsive Web Design, SEO Optimization',
      date: 'Sept 2025',
      graphicClass: 'bg-gradient-4',
      stamp: 'LUMEN',
      deliverables: ['Semantic Schema', 'SEO Architecture', 'Responsive Layouts', 'Database Cataloging'],
      description1: 'The Lumen Archive houses historical typography resources. They needed a robust, search-optimized platform that allows researchers to explore catalog items seamlessly across desktop and mobile screens.',
      description2: 'We re-architected their database layout to utilize semantic HTML5 elements. We implemented structural microdata and optimized loading structures, which improved search visibility by 150% in the three months following launch.',
      quote: '“We needed our archives to be accessible and prominent. Nexora Studio delivered a system that satisfies our criteria and visual requirements.”',
      author: 'Dr. Arthur Pendelton, Curator'
    },
    'proj-5': {
      title: 'Nexus System',
      tag: 'UI/UX APP',
      client: 'Nexus Networks',
      service: 'Web App Interface, Design System',
      date: 'Aug 2025',
      graphicClass: 'bg-gradient-5',
      stamp: 'NEXUS',
      deliverables: ['Grid Dashboard Design', 'Data Visualization', 'Interactive Charts', 'Design System'],
      description1: 'Nexus System is an analytics portal for distributed energy grids. The challenge lay in translating dense real-time charts and data streams into a clean, legible interface.',
      description2: 'Our team engineered a modular dashboard grid system built with crisp black borders and contrasting highlight cells. The layout provides operators with instant visibility into grid exceptions, minimizing search paths and errors.',
      quote: '“The brutal simplicity of the Nexus layout enables our support agents to make critical grid decisions twice as fast as before.”',
      author: 'Viktor Kael, COO of Nexus Networks'
    },
    'proj-6': {
      title: 'Solstice Studios',
      tag: 'BRANDING',
      client: 'Solstice Films',
      service: 'Identity Design, Digital Brand Guidelines',
      date: 'July 2025',
      graphicClass: 'bg-gradient-6',
      stamp: 'SOLSTICE',
      deliverables: ['Wordmark Identity', 'Cinematic Type scale', 'Motion Guidelines', 'Asset Kit Design'],
      description1: 'Solstice Studios is an independent film studio. They requested a branding system that references classic cinematic film titles while utilizing modern, high-contrast layouts.',
      description2: 'We built their visual identity around large typography scales and a high-contrast accent layout. The brand assets deploy seamlessly across title cards, marketing materials, and digital touchpoints.',
      quote: '“Nexora captured the heritage of cinema and translated it into a modern, clinical design that defines our brand identity.”',
      author: 'Julian Cole, Creative Director'
    }
  };

  /* ==========================================================================
     2. Responsive Navigation & Mobile Menu
     ========================================================================== */
  const burgerBtn = document.getElementById('burger-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
    
    if (!isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMobileMenu = () => {
    burgerBtn.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  };

  burgerBtn.addEventListener('click', toggleMobileMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu if resized back to desktop size
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      closeMobileMenu();
    }
  });

  /* ==========================================================================
     3. Persistent Dark Mode Toggle
     ========================================================================== */
  const darkModeBtn = document.getElementById('dark-mode-btn');
  const bodyElement = document.body;

  const setDarkMode = (enabled) => {
    if (enabled) {
      bodyElement.classList.add('dark-mode');
      darkModeBtn.setAttribute('aria-label', 'Switch to Light Mode');
      darkModeBtn.setAttribute('title', 'Switch to Light Mode');
    } else {
      bodyElement.classList.remove('dark-mode');
      darkModeBtn.setAttribute('aria-label', 'Switch to Dark Mode');
      darkModeBtn.setAttribute('title', 'Switch to Dark Mode');
    }
  };

  // Determine initial state
  const storedTheme = localStorage.getItem('darkMode');
  if (storedTheme === 'enabled') {
    setDarkMode(true);
  } else if (storedTheme === 'disabled') {
    setDarkMode(false);
  } else {
    // If no preference stored, follow system theme preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(systemPrefersDark);
  }

  darkModeBtn.addEventListener('click', () => {
    const isCurrentlyDark = bodyElement.classList.contains('dark-mode');
    const newState = !isCurrentlyDark;
    setDarkMode(newState);
    localStorage.setItem('darkMode', newState ? 'enabled' : 'disabled');
  });

  // Watch for system preference changes and apply only if user has no stored preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('darkMode')) {
      setDarkMode(e.matches);
    }
  });

  /* ==========================================================================
     4. Intersection Observer Scroll Reveal
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOptions = {
    root: null, // Viewport
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: '0px 0px -50px 0px' // Offset slightly to trigger early
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, revealOptions);

  revealElements.forEach(elem => {
    revealObserver.observe(elem);
  });

  /* ==========================================================================
     4.5. MouseMove Hover coordinates parallax inside Hero visual
     ========================================================================== */
  const artFrame = document.querySelector('.brutalist-art-frame');
  const shapes = document.querySelectorAll('.abstract-shape');

  if (artFrame && shapes.length > 0) {
    artFrame.addEventListener('mousemove', (e) => {
      const rect = artFrame.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;

      shapes.forEach((shape, index) => {
        const factor = (index + 1) * 35;
        const xOffset = xNorm * factor;
        const yOffset = yNorm * factor;
        shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      });
    });

    artFrame.addEventListener('mouseleave', () => {
      shapes.forEach(shape => {
        shape.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  /* ==========================================================================
     5. Scroll Progress Bar
     ========================================================================== */
  const progressBar = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${progress}%`;
    }
  });

  /* ==========================================================================
     6. Services Accordion Mechanics
     ========================================================================== */
  const serviceItems = document.querySelectorAll('.service-item');

  const handleServiceClick = (item, btn, body) => {
    const isDesktop = window.innerWidth >= 768;
    const isAlreadyActive = item.classList.contains('active');

    // Collapse others
    serviceItems.forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.service-header-btn');
        const otherBody = otherItem.querySelector('.service-body');
        
        otherBody.setAttribute('aria-hidden', 'true');
        otherBtn.setAttribute('aria-expanded', 'false');
        if (!isDesktop) {
          otherBody.style.height = '0px';
        } else {
          otherBody.style.height = '';
        }
      }
    });

    // Toggle current
    if (isAlreadyActive) {
      if (isDesktop) return; // Desktop accordion requires at least one active card

      item.classList.remove('active');
      body.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      body.style.height = '0px';
    } else {
      item.classList.add('active');
      body.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      if (!isDesktop) {
        body.style.height = `${body.scrollHeight}px`;
      } else {
        body.style.height = '';
      }
    }
  };

  serviceItems.forEach(item => {
    const btn = item.querySelector('.service-header-btn');
    const body = item.querySelector('.service-body');

    btn.addEventListener('click', () => {
      handleServiceClick(item, btn, body);
    });
  });

  // Watch window resizing to clean up custom style heights
  window.addEventListener('resize', () => {
    const isDesktop = window.innerWidth >= 768;
    serviceItems.forEach(item => {
      const body = item.querySelector('.service-body');
      if (isDesktop) {
        body.style.height = '';
      } else {
        if (item.classList.contains('active')) {
          body.style.height = `${body.scrollHeight}px`;
        } else {
          body.style.height = '0px';
        }
      }
    });
  });

  /* ==========================================================================
     7. Portfolio Filter Animations
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 1. Update filter buttons active classes
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // 2. Sequential Filter Animation (Fade out all non-matches -> Toggle visibility -> Fade in matches)
      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const matches = (filterVal === 'all' || category === filterVal);

        card.classList.remove('fade-in');
        if (!matches) {
          card.classList.add('fade-out');
        }
      });

      setTimeout(() => {
        portfolioCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const matches = (filterVal === 'all' || category === filterVal);

          if (matches) {
            if (card.classList.contains('hide')) {
              card.classList.remove('hide');
              card.classList.remove('fade-out');
              void card.offsetWidth; // Force layout recalculation
              card.classList.add('fade-in');
            } else {
              card.classList.remove('fade-out');
              card.classList.add('fade-in');
            }
          } else {
            card.classList.add('hide');
          }
        });
      }, 400); // Sync with CSS transition
    });
  });

  /* ==========================================================================
     8. Case Study Modal Focus Trap & Esc Listener
     ========================================================================== */
  const modalOverlay = document.getElementById('case-study-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalContent = document.getElementById('modal-content');
  let previouslyFocusedElement = null;

  // Render modal layout programmatically based on active database details
  const renderModalContent = (projectData) => {
    return `
      <div class="modal-project-header">
        <span class="tagline-mono">${projectData.tag} // CLIENT PARTNER</span>
        <h2 class="section-title">${projectData.title}</h2>
      </div>

      <div class="modal-project-meta-grid">
        <div class="modal-meta-item">
          <span class="meta-label">CLIENT</span>
          <span class="meta-value">${projectData.client}</span>
        </div>
        <div class="modal-meta-item">
          <span class="meta-label">ROLE / SERVICE</span>
          <span class="meta-value">${projectData.service}</span>
        </div>
        <div class="modal-meta-item">
          <span class="meta-label">TIMELINE</span>
          <span class="meta-value">${projectData.date}</span>
        </div>
        <div class="modal-meta-item">
          <span class="meta-label">DELIVERABLES</span>
          <div class="meta-tags">
            ${projectData.deliverables.map(item => `<span class="meta-tag">${item}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="modal-project-visual">
        <div class="brutalist-card-graphic ${projectData.graphicClass}">
          <div class="card-stamp" style="color: rgba(250,249,246,0.15)">${projectData.stamp}</div>
        </div>
      </div>

      <div class="modal-project-body-grid">
        <div class="modal-body-left">
          <h4>Design Philosophy</h4>
          <p>${projectData.description1}</p>
          <p>${projectData.description2}</p>
        </div>
        <div class="modal-body-right">
          <blockquote class="modal-quote">${projectData.quote}</blockquote>
          <span class="modal-quote-author">${projectData.author}</span>
        </div>
      </div>
    `;
  };

  const openModal = (projectId) => {
    const data = PROJECTS_DATABASE[projectId];
    if (!data) return;

    previouslyFocusedElement = document.activeElement;

    // Inject data
    modalContent.innerHTML = renderModalContent(data);

    // Open animations & lock scroll
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Move focus inside
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Clear content
    setTimeout(() => {
      modalContent.innerHTML = '';
    }, 450);

    // Restore focus
    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
    }
  };

  // Click card to trigger modal
  portfolioCards.forEach(card => {
    card.addEventListener('click', () => {
      openModal(card.id);
    });
    
    // Accessibility keyboard support to trigger on 'Enter'
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.id);
      }
    });
  });

  // Close handlers
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Escape key listener to close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Focus trap implementation for screen-readers & navigation
  modalOverlay.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    // Get list of focusable elements in modal
    const focusableSelector = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';
    const focusableElements = Array.from(modalOverlay.querySelectorAll(focusableSelector)).filter(el => {
      return el.tabIndex >= 0 && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0;
    });
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) { // Tab backwards
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else { // Tab forwards
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  });

  /* ==========================================================================
     9. Testimonial Slideshow Auto-Rotator (Hover-Pause)
     ========================================================================== */
  const testimonialContainer = document.getElementById('testimonial-slider-wrapper');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testimonialDots = document.querySelectorAll('.dot-btn');
  let currentSlideIndex = 0;
  let testimonialInterval = null;

  const showSlide = (index) => {
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    testimonialDots.forEach(dot => {
      dot.classList.remove('active');
      dot.removeAttribute('aria-current');
    });

    currentSlideIndex = index;
    testimonialSlides[currentSlideIndex].classList.add('active');
    testimonialDots[currentSlideIndex].classList.add('active');
    testimonialDots[currentSlideIndex].setAttribute('aria-current', 'true');
  };

  const startAutoRotation = () => {
    if (testimonialInterval) clearInterval(testimonialInterval);
    testimonialInterval = setInterval(() => {
      const nextIndex = (currentSlideIndex + 1) % testimonialSlides.length;
      showSlide(nextIndex);
    }, 4000); // Auto rotate every 4s
  };

  const stopAutoRotation = () => {
    if (testimonialInterval) clearInterval(testimonialInterval);
  };

  // Init autoplay
  startAutoRotation();

  // Hover pauses rotation
  testimonialContainer.addEventListener('mouseenter', stopAutoRotation);
  testimonialContainer.addEventListener('mouseleave', startAutoRotation);

  // Manual dot selectors click handler
  testimonialDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
      showSlide(slideIndex);
      // Restart timers
      stopAutoRotation();
      startAutoRotation();
    });
  });

  /* ==========================================================================
     10. Contact Form Validation
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatusAlert = document.getElementById('form-status-alert');

  const fields = {
    name: {
      input: document.getElementById('user-name'),
      validator: (val) => val.trim().length > 0
    },
    email: {
      input: document.getElementById('user-email'),
      validator: (val) => {
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(val.trim());
      }
    },
    message: {
      input: document.getElementById('user-message'),
      validator: (val) => val.trim().length >= 10
    }
  };

  const validateField = (fieldName) => {
    const fieldObj = fields[fieldName];
    const val = fieldObj.input.value;
    const isValid = fieldObj.validator(val);

    if (isValid) {
      fieldObj.input.classList.remove('invalid');
      fieldObj.input.setAttribute('aria-invalid', 'false');
    } else {
      fieldObj.input.classList.add('invalid');
      fieldObj.input.setAttribute('aria-invalid', 'true');
    }
    return isValid;
  };

  // Real-time error clearance on input changes
  Object.keys(fields).forEach(key => {
    const inputEl = fields[key].input;
    inputEl.addEventListener('input', () => {
      // If user fixes the input, remove invalid class
      if (fields[key].validator(inputEl.value)) {
        inputEl.classList.remove('invalid');
        inputEl.setAttribute('aria-invalid', 'false');
      }
    });
  });

  // Submit Handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    Object.keys(fields).forEach(key => {
      const isFieldValid = validateField(key);
      if (!isFieldValid) {
        isFormValid = false;
      }
    });

    formStatusAlert.className = 'form-status-alert';
    formStatusAlert.innerHTML = '';

    if (isFormValid) {
      // Simulate API submit delay
      const submitBtn = document.getElementById('form-submit-btn');
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'TRANSMITTING MESSAGE...';

      setTimeout(() => {
        // Success feedback
        formStatusAlert.classList.add('success');
        formStatusAlert.innerHTML = 'Transmission successful. Nexora Atelier will respond to your request within 24 hours.';
        
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Project Request <span class="arrow">→</span>';

        // Clear status alert after 6s
        setTimeout(() => {
          formStatusAlert.style.display = 'none';
          formStatusAlert.className = 'form-status-alert';
          formStatusAlert.innerHTML = '';
        }, 6000);
      }, 1500);

    } else {
      // General warning alert
      formStatusAlert.classList.add('error');
      formStatusAlert.innerHTML = 'Correction required. Please review the highlighted fields in the form and try again.';
      
      // Focus on first invalid field
      const firstInvalid = document.querySelector('.form-input.invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  });

});
