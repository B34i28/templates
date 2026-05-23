/**
 * NovaShop - Premium Minimal Luxury E-Commerce Script
 * Handles Cart State, LocalStorage, Modals, Focus Traps, Filters & Animations
 */

// --- 1. Product Data Array (12 Curated Minimal Luxury Items) ---
const PRODUCTS = [
  {
    id: 1,
    name: "Aurelia Silk Dress",
    category: "Women",
    tags: ["new"],
    price: 290,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #f5f1ea 0%, #dbd4c7 100%)",
    sizes: ["XS", "S", "M", "L"],
    description: "Crafted from 100% organic mulberry silk, the Aurelia dress features a fluid cowl neckline, an open back, and a bias-cut skirt that skims the body. An editorial staple designed for effortless evening luxury."
  },
  {
    id: 2,
    name: "Classic Trench Coat",
    category: "Women",
    tags: ["bestseller"],
    price: 420,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #efebe9 0%, #d7ccc8 100%)",
    sizes: ["S", "M", "L", "XL"],
    description: "A tailored double-breasted trench coat engineered from water-resistant Italian cotton gabardine. Finished with traditional shoulder epaulets, a wide storm flap, and horn buttons."
  },
  {
    id: 3,
    name: "Esme Cashmere Sweater",
    category: "Women",
    tags: ["sale"],
    price: 180,
    originalPrice: 240,
    imageGradient: "linear-gradient(135deg, #fbe9e7 0%, #ffccbc 100%)",
    sizes: ["XS", "S", "M", "L"],
    description: "Loomed from ultra-soft Mongolian cashmere in a relaxed silhouette. Features detailed ribbed mock-neck trim, dropped shoulders, and extended cuffs for a cozy yet elevated feel."
  },
  {
    id: 4,
    name: "Leather Saddle Bag",
    category: "Accessories",
    tags: ["bestseller"],
    price: 350,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #eceff1 0%, #cfd8dc 100%)",
    sizes: ["OS"],
    description: "An elegant, structural shoulder bag sculpted from vegetable-tanned smooth calfskin leather. It is detailed with hand-painted raw edges, micro-suede lining, and a hidden magnet closure."
  },
  {
    id: 5,
    name: "Minimalist Slide Sandals",
    category: "Women",
    tags: ["sale"],
    price: 160,
    originalPrice: 220,
    imageGradient: "linear-gradient(135deg, #f7f3ec 0%, #dfd8cb 100%)",
    sizes: ["36", "37", "38", "39", "40"],
    description: "Pure Italian nappa leather slides with a sleek single-band front and structured square toe. Built with a padded leather footbed for comfort during warm-weather styling."
  },
  {
    id: 6,
    name: "Linen Wrap Blazer",
    category: "Men",
    tags: ["new"],
    price: 240,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #eae5d8 0%, #ccc4b4 100%)",
    sizes: ["M", "L", "XL"],
    description: "Woven in Tuscany from pure organic flax linen. This double-breasted wrap blazer provides structured softness, complete with unlined inner seams for comfortable breathing in heat."
  },
  {
    id: 7,
    name: "Ribbed Silk-Knit Top",
    category: "Women",
    tags: ["bestseller"],
    price: 95,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #f1f0ea 0%, #dcdad0 100%)",
    sizes: ["XS", "S", "M", "L"],
    description: "A luxury foundation piece knitted from a fine silk-and-cotton blend. The tight-rib structure offers clean support, featuring a neat crew neckline and seamless finishes."
  },
  {
    id: 8,
    name: "Tailored Silk Trousers",
    category: "Women",
    tags: ["new"],
    price: 210,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #f9f8f6 0%, #e6e3dd 100%)",
    sizes: ["XS", "S", "M", "L"],
    description: "Fluid, high-waisted silk crepe trousers featuring sharp front pleats and side slip pockets. A wide-leg cut gives a dramatic sense of motion on the move."
  },
  {
    id: 9,
    name: "Gold Vermeil Hoops",
    category: "Accessories",
    tags: ["bestseller"],
    price: 125,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #fbfbf9 0%, #e6dfd3 100%)",
    sizes: ["OS"],
    description: "Minimalist chunky hoop earrings crafted from solid sterling silver base, plated in thick 18k yellow gold vermeil. Hypoallergenic, comfortable, and perfect for daily wear."
  },
  {
    id: 10,
    name: "Cashmere Fringe Scarf",
    category: "Accessories",
    tags: ["sale"],
    price: 150,
    originalPrice: 195,
    imageGradient: "linear-gradient(135deg, #eceee9 0%, #d4d8cf 100%)",
    sizes: ["OS"],
    description: "An oversized cashmere wrap loomed with a delicate, hand-twisted fringe edge. Highly insulative yet remarkably lightweight, serving as an ideal travel companion."
  },
  {
    id: 11,
    name: "Cat-Eye Sunglasses",
    category: "Accessories",
    tags: ["new"],
    price: 175,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #eaeae6 0%, #cccccc 100%)",
    sizes: ["OS"],
    description: "An upswept retro-modern profile carved from premium biodegradable acetate. Equipped with durable Carl Zeiss mineral glass lenses offering 100% UV protection."
  },
  {
    id: 12,
    name: "Suede Chelsea Boots",
    category: "Men",
    tags: ["bestseller"],
    price: 310,
    originalPrice: null,
    imageGradient: "linear-gradient(135deg, #e3dfd5 0%, #c4bfb3 100%)",
    sizes: ["40", "41", "42", "43", "44"],
    description: "Fine Italian calf suede Chelsea boots. Constructed in Portugal using a Blake stitch method. Complete with comfortable elastic panels and a protective rubber crepe sole."
  }
];

// --- 2. Cart State Management Class ---
class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('novashop_cart')) || [];
  }

  save() {
    localStorage.setItem('novashop_cart', JSON.stringify(this.items));
    this.updateNavbarBadge();
    this.renderCartItems();
  }

  addItem(productId, size, quantity) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Check if item with exact product ID and size already in cart
    const existingIndex = this.items.findIndex(item => item.product.id === productId && item.size === size);

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        product,
        size,
        quantity
      });
    }

    this.save();
    this.openDrawer();
  }

  removeItem(productId, size) {
    this.items = this.items.filter(item => !(item.product.id === productId && item.size === size));
    this.save();
  }

  updateQuantity(productId, size, delta) {
    const index = this.items.findIndex(item => item.product.id === productId && item.size === size);
    if (index === -1) return;

    this.items[index].quantity += delta;
    if (this.items[index].quantity <= 0) {
      this.removeItem(productId, size);
    } else {
      this.save();
    }
  }

  getCartCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getCartSubtotal() {
    return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  updateNavbarBadge() {
    const badges = document.querySelectorAll('.cart-count-badge');
    const count = this.getCartCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  openDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    document.body.classList.add('scroll-locked');
    drawer.classList.add('active');
    overlay.classList.add('active');
    
    // Focus Trap Activation
    this.activeFocusTrapCleanup = initFocusTrap(drawer, () => this.closeDrawer());
  }

  closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    document.body.classList.remove('scroll-locked');
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    
    // Cleanup Focus Trap
    if (this.activeFocusTrapCleanup) {
      this.activeFocusTrapCleanup();
      this.activeFocusTrapCleanup = null;
    }
  }

  renderCartItems() {
    const container = document.getElementById('cartItemsContainer');
    const subtotalValueEl = document.getElementById('cartSubtotalValue');
    
    // Check if elements exist
    if (!container || !subtotalValueEl) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </div>
          <p class="cart-empty-text">Your cart is empty</p>
          <a href="#productsSection" class="btn-primary" id="emptyCartShopBtn" style="padding: 12px 30px;">Shop New Arrivals</a>
        </div>
      `;
      // Close side nav when clicking empty cart CTA button
      const emptyShopBtn = document.getElementById('emptyCartShopBtn');
      if (emptyShopBtn) {
        emptyShopBtn.addEventListener('click', () => this.closeDrawer());
      }
      subtotalValueEl.textContent = "$0";
      return;
    }

    container.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <div class="cart-item-image" style="background: ${item.product.imageGradient}">
          <div class="cart-item-placeholder">${item.product.name.split(' ')[0]}</div>
        </div>
        <div class="cart-item-details">
          <div class="cart-item-meta">
            <div>
              <h4 class="cart-item-name">${item.product.name}</h4>
              <p class="cart-item-size">Size: <strong>${item.size}</strong></p>
            </div>
            <button class="cart-item-remove" data-id="${item.product.id}" data-size="${item.size}">Remove</button>
          </div>
          <div class="cart-item-actions">
            <div class="qty-stepper">
              <button class="qty-btn qty-decrease" data-id="${item.product.id}" data-size="${item.size}">−</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn qty-increase" data-id="${item.product.id}" data-size="${item.size}">+</button>
            </div>
            <span class="cart-item-price">$${item.product.price * item.quantity}</span>
          </div>
        </div>
      </div>
    `).join('');

    subtotalValueEl.textContent = `$${this.getCartSubtotal()}`;

    // Add event listeners to quantities and removes
    container.querySelectorAll('.qty-decrease').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const size = e.currentTarget.dataset.size;
        this.updateQuantity(id, size, -1);
      });
    });

    container.querySelectorAll('.qty-increase').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const size = e.currentTarget.dataset.size;
        this.updateQuantity(id, size, 1);
      });
    });

    container.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const size = e.currentTarget.dataset.size;
        this.removeItem(id, size);
      });
    });
  }
}

// Instantiate Shopping Cart state
const cart = new ShoppingCart();

// --- 3. Accessibility Focus Trap Implementation ---
function initFocusTrap(element, onCloseCallback) {
  const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  const focusableElements = Array.from(element.querySelectorAll(focusableSelectors));
  
  if (focusableElements.length === 0) return () => {};

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  // Store previously active element to restore focus after closing
  const previouslyFocusedElement = document.activeElement;

  // Small delay to prevent initial double triggers in modals
  setTimeout(() => {
    firstElement.focus();
  }, 50);

  const handleKeyDown = function(e) {
    if (e.key === 'Tab') {
      if (e.shiftKey) { // Shift + Tab
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else { // Tab
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    } else if (e.key === 'Escape') {
      if (onCloseCallback) onCloseCallback();
      e.preventDefault();
    }
  };

  element.addEventListener('keydown', handleKeyDown);

  // Return a cleanup function
  return function() {
    element.removeEventListener('keydown', handleKeyDown);
    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
    }
  };
}

// --- 4. Render and Filter Products Grid ---
function renderProductGrid(filterTag = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  // Add fade-out class to trigger CSS transition
  grid.classList.add('fade-out');

  // Wait for fade-out animation to complete, then change data and fade back in
  setTimeout(() => {
    let filtered = PRODUCTS;
    if (filterTag !== 'all') {
      filtered = PRODUCTS.filter(p => p.tags.includes(filterTag) || p.category.toLowerCase() === filterTag.toLowerCase());
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-style: italic; padding: 40px; color: var(--color-text-secondary);">No products found in this category.</p>`;
    } else {
      grid.innerHTML = filtered.map(product => {
        const isSale = product.tags.includes('sale');
        const badgeHTML = product.tags.includes('new') 
          ? `<span class="product-badge">New</span>` 
          : isSale 
          ? `<span class="product-badge sale">Sale</span>` 
          : product.tags.includes('bestseller') 
          ? `<span class="product-badge">Best</span>` 
          : '';

        const priceHTML = isSale 
          ? `<span class="product-price sale-price">$${product.price}</span>
             <span class="product-price-old">$${product.originalPrice}</span>`
          : `<span class="product-price">$${product.price}</span>`;

        return `
          <div class="product-card" data-category="${product.category}">
            <div class="product-image-container">
              ${badgeHTML}
              <div class="product-card-placeholder" style="background: ${product.imageGradient}">
                <div class="product-placeholder-logo">NOVASHOP</div>
                <div class="product-placeholder-name">${product.name}</div>
              </div>
              <div class="product-actions-overlay">
                <button class="action-btn action-btn-quickview" data-id="${product.id}">Quick View</button>
                <button class="action-btn action-btn-addtocart" data-id="${product.id}">Add to Cart</button>
              </div>
            </div>
            <div class="product-info">
              <span class="product-card-category">${product.category}</span>
              <a href="#" class="product-card-title-link action-btn-quickview" data-id="${product.id}">${product.name}</a>
              <div class="product-price-wrapper">
                ${priceHTML}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // Remove fade-out class to fade elements in
    grid.classList.remove('fade-out');

    // Rebind Quick View and Quick Add event listeners
    bindGridEventListeners();
  }, 300); // matches style.css grid transitions duration
}

function bindGridEventListeners() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  // Add click listener to quickview buttons
  grid.querySelectorAll('.action-btn-quickview').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = parseInt(btn.dataset.id);
      openQuickViewModal(id);
    });
  });

  // Add click listener to direct add to cart buttons (default to first size option)
  grid.querySelectorAll('.action-btn-addtocart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = parseInt(btn.dataset.id);
      const product = PRODUCTS.find(p => p.id === id);
      if (product) {
        // Direct add adds the first available size
        const defaultSize = product.sizes[0] || "OS";
        cart.addItem(product.id, defaultSize, 1);
      }
    });
  });
}

// --- 5. Quick View Modal Implementation ---
let activeQuickViewCleanup = null;

function openQuickViewModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modalOverlay = document.getElementById('quickviewModal');
  const modalLeft = modalOverlay.querySelector('.modal-left');
  const modalRight = modalOverlay.querySelector('.modal-right');
  
  if (!modalOverlay || !modalLeft || !modalRight) return;

  // Reset modal content
  modalLeft.style.background = product.imageGradient;
  modalLeft.innerHTML = `
    <div class="modal-image-placeholder">
      <div class="modal-placeholder-logo">NOVASHOP</div>
      <div class="modal-placeholder-name">${product.name}</div>
    </div>
  `;

  const isSale = product.tags.includes('sale');
  const priceHTML = isSale
    ? `<span class="modal-price sale">$${product.price}</span>
       <span class="modal-price-old">$${product.originalPrice}</span>`
    : `<span class="modal-price">$${product.price}</span>`;

  const sizesHTML = product.sizes.map((size, index) => `
    <button class="size-btn ${index === 0 ? 'active' : ''}" data-size="${size}">${size}</button>
  `).join('');

  modalRight.innerHTML = `
    <span class="modal-category">${product.category}</span>
    <h3 class="modal-title">${product.name}</h3>
    <div class="modal-price-row">${priceHTML}</div>
    <p class="modal-description">${product.description}</p>
    
    <div class="modal-option-group">
      <span class="modal-option-label">Select Size</span>
      <div class="size-selector" id="modalSizeSelector">
        ${sizesHTML}
      </div>
    </div>

    <div class="modal-option-group">
      <span class="modal-option-label">Quantity</span>
      <div class="purchase-row">
        <div class="qty-stepper">
          <button class="qty-btn" id="modalQtyDecrease">−</button>
          <span class="qty-value" id="modalQtyValue">1</span>
          <button class="qty-btn" id="modalQtyIncrease">+</button>
        </div>
        <button class="modal-add-to-cart-btn btn-primary" id="modalAddToCartBtn">
          Add To Cart
        </button>
      </div>
    </div>
  `;

  // Bind Size Selection Interaction
  const sizeButtons = modalRight.querySelectorAll('.size-btn');
  let selectedSize = product.sizes[0] || "OS";

  sizeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      sizeButtons.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      selectedSize = e.currentTarget.dataset.size;
    });
  });

  // Bind Quantity Selector Interaction
  let quantityValue = 1;
  const qtyValEl = document.getElementById('modalQtyValue');
  const qtyDecEl = document.getElementById('modalQtyDecrease');
  const qtyIncEl = document.getElementById('modalQtyIncrease');

  qtyDecEl.addEventListener('click', () => {
    if (quantityValue > 1) {
      quantityValue--;
      qtyValEl.textContent = quantityValue;
    }
  });

  qtyIncEl.addEventListener('click', () => {
    quantityValue++;
    qtyValEl.textContent = quantityValue;
  });

  // Bind Add To Cart Inside Modal
  const addToCartBtn = document.getElementById('modalAddToCartBtn');
  addToCartBtn.addEventListener('click', () => {
    cart.addItem(product.id, selectedSize, quantityValue);
    closeQuickViewModal();
  });

  // Open Modal visually
  document.body.classList.add('scroll-locked');
  modalOverlay.classList.add('active');

  // Trigger Accessibility Focus Trap
  activeQuickViewCleanup = initFocusTrap(modalOverlay, () => closeQuickViewModal());
}

function closeQuickViewModal() {
  const modalOverlay = document.getElementById('quickviewModal');
  if (!modalOverlay) return;

  document.body.classList.remove('scroll-locked');
  modalOverlay.classList.remove('active');

  // Clean up focus trap listeners
  if (activeQuickViewCleanup) {
    activeQuickViewCleanup();
    activeQuickViewCleanup = null;
  }
}

// --- 6. Promotional Countdown Timer ---
function initCountdownTimer() {
  const daysEl = document.getElementById('timerDays');
  const hoursEl = document.getElementById('timerHours');
  const minsEl = document.getElementById('timerMins');
  const secsEl = document.getElementById('timerSecs');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Set mock end date (7 days from the current session load)
  let targetDate = localStorage.getItem('novashop_promo_end');
  if (!targetDate) {
    const date = new Date();
    date.setDate(date.getDate() + 7); // 7 days in future
    targetDate = date.getTime();
    localStorage.setItem('novashop_promo_end', targetDate);
  } else {
    targetDate = parseInt(targetDate);
    // If targeted date has passed, reset it for mock continuous display
    if (targetDate - new Date().getTime() <= 0) {
      const date = new Date();
      date.setDate(date.getDate() + 7);
      targetDate = date.getTime();
      localStorage.setItem('novashop_promo_end', targetDate);
    }
  }

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer(); // Initial call
  const timerInterval = setInterval(updateTimer, 1000);
}

// --- 7. Event Binding & DOM Content Loaded ---
document.addEventListener('DOMContentLoaded', () => {
  // A. Initialize Cart UI Elements
  cart.updateNavbarBadge();
  cart.renderCartItems();

  // B. Rendering initial product list
  renderProductGrid('all');

  // C. Category Filters Click Bindings
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterButtons.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      
      const filterValue = e.currentTarget.dataset.filter;
      renderProductGrid(filterValue);
    });
  });

  // D. Dismissible Announcement Bar
  const announceBar = document.getElementById('announcementBar');
  const announceCloseBtn = document.getElementById('announcementClose');
  
  if (announceBar && announceCloseBtn) {
    const isDismissed = localStorage.getItem('novashop_announcement_dismissed') === 'true';
    if (isDismissed) {
      announceBar.classList.add('dismissed');
    }

    announceCloseBtn.addEventListener('click', () => {
      announceBar.classList.add('dismissed');
      localStorage.setItem('novashop_announcement_dismissed', 'true');
    });
  }

  // E. Mobile Navigation & Hamburger Menu
  const mobileToggleBtn = document.getElementById('mobileToggle');
  const mobileNavPanel = document.getElementById('mobileNavPanel');
  
  if (mobileToggleBtn && mobileNavPanel) {
    mobileToggleBtn.addEventListener('click', () => {
      const active = mobileNavPanel.classList.toggle('active');
      mobileToggleBtn.classList.toggle('active');
      
      if (active) {
        document.body.classList.add('scroll-locked');
      } else {
        document.body.classList.remove('scroll-locked');
      }
    });

    // Close mobile nav when link is clicked
    mobileNavPanel.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavPanel.classList.remove('active');
        mobileToggleBtn.classList.remove('active');
        document.body.classList.remove('scroll-locked');
      });
    });
  }

  // F. Search Toggle Action
  const searchToggleBtn = document.getElementById('searchToggle');
  const searchOverlayBar = document.getElementById('searchOverlayBar');
  const searchCloseBtn = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');

  if (searchToggleBtn && searchOverlayBar) {
    searchToggleBtn.addEventListener('click', () => {
      searchOverlayBar.classList.add('active');
      setTimeout(() => searchInput.focus(), 150);
    });

    searchCloseBtn.addEventListener('click', () => {
      searchOverlayBar.classList.remove('active');
      searchInput.value = '';
    });

    // Close on outside click
    document.addEventListener('mousedown', (e) => {
      if (searchOverlayBar.classList.contains('active') && 
          !searchOverlayBar.contains(e.target) && 
          !searchToggleBtn.contains(e.target)) {
        searchOverlayBar.classList.remove('active');
      }
    });
  }

  // G. Cart Sidebar Sidebar Controls
  const cartToggleBtn = document.getElementById('cartToggle');
  const cartDrawerCloseBtn = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');

  if (cartToggleBtn) {
    cartToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      cart.openDrawer();
    });
  }

  if (cartDrawerCloseBtn) {
    cartDrawerCloseBtn.addEventListener('click', () => {
      cart.closeDrawer();
    });
  }

  if (cartOverlay) {
    cartOverlay.addEventListener('click', () => {
      cart.closeDrawer();
    });
  }

  // H. Quick View Modal Close Triggers
  const modalCloseBtn = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('quickviewModal');

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      closeQuickViewModal();
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      // If clicking directly on backdrop overlay container
      if (e.target === modalOverlay) {
        closeQuickViewModal();
      }
    });
  }

  // I. Newsletter Form Submit with Regex Validation
  const newsletterForm = document.getElementById('newsletterForm');
  const feedbackEl = document.getElementById('newsletterFeedback');

  if (newsletterForm && feedbackEl) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      const email = emailInput.value.trim();
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      feedbackEl.className = 'newsletter-feedback'; // reset classes

      if (!email) {
        feedbackEl.classList.add('error');
        feedbackEl.textContent = 'Please enter an email address.';
        return;
      }

      if (!emailPattern.test(email)) {
        feedbackEl.classList.add('error');
        feedbackEl.textContent = 'Please enter a valid email address.';
        return;
      }

      // Success Scenario
      feedbackEl.classList.add('success');
      feedbackEl.textContent = 'Thank you for joining. Your 15% code has been sent!';
      emailInput.value = '';

      // Fade out feedback message after 5 seconds
      setTimeout(() => {
        feedbackEl.style.opacity = '0';
        setTimeout(() => {
          feedbackEl.className = 'newsletter-feedback';
          feedbackEl.style.opacity = '';
        }, 400);
      }, 5000);
    });
  }

  // J. Parallax Effect scrolling listener
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`);
  });

  // K. Category Strip clicks scroll-to & filter
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const targetTag = card.dataset.categoryTag;
      if (!targetTag) return;

      e.preventDefault();

      // Set tag active in filters row
      const correspondingBtn = document.querySelector(`.filter-btn[data-filter="${targetTag}"]`);
      if (correspondingBtn) {
        filterButtons.forEach(b => b.classList.remove('active'));
        correspondingBtn.classList.add('active');
      }

      // Re-render
      renderProductGrid(targetTag);

      // Smooth scroll down to grid
      const productsSection = document.getElementById('productsSection');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // L. Checkout Button Mock Feedback
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert('Thank you for testing NovaShop! Checkout flow would connect to your platform APIs here.');
    });
  }

  // N. Navigation Links Click Bindings
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const filterValue = link.dataset.filter;
      if (!filterValue) return;

      e.preventDefault();

      // Set corresponding filter button active if it exists
      const correspondingBtn = document.querySelector(`.filter-btn[data-filter="${filterValue}"]`);
      filterButtons.forEach(b => b.classList.remove('active'));
      if (correspondingBtn) {
        correspondingBtn.classList.add('active');
      }

      // Re-render
      renderProductGrid(filterValue);

      // Close mobile navigation drawer if open
      if (mobileNavPanel && mobileNavPanel.classList.contains('active')) {
        mobileNavPanel.classList.remove('active');
        if (mobileToggleBtn) mobileToggleBtn.classList.remove('active');
        document.body.classList.remove('scroll-locked');
      }

      // Smooth scroll to products section
      const productsSection = document.getElementById('productsSection');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // M. Initialize Countdown Timer
  initCountdownTimer();
});
