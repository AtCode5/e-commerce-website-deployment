// ================= PRODUCTS DATABASE =================
const PRODUCTS = [
  {
    id: 1,
    name: "AURA Eclipse ANC Headphones",
    category: "Audio",
    price: 299.99,
    rating: 4.8,
    ratingCount: 142,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop",
    description: "Designed for immersive audio experiences, the AURA Eclipse headphones feature Hybrid Active Noise Cancellation, custom 40mm beryllium drivers, and a 40-hour battery life. Experience studio-grade acoustic depth with plush memory foam earcups.",
    specs: {
      "Drivers": "40mm Beryllium",
      "Battery Life": "Up to 40 Hours",
      "ANC": "Hybrid (4 Microphones)",
      "Weight": "260g",
      "Connectivity": "Bluetooth 5.2 / Aux"
    }
  },
  {
    id: 2,
    name: "AURA Neo Wireless Buds",
    category: "Audio",
    price: 149.99,
    rating: 4.6,
    ratingCount: 98,
    badge: "New Release",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop",
    description: "True wireless earbuds featuring state-of-the-art aptX adaptive sound, touch-sensitive tap controls, and a compact wireless charging case. Sweat-proof and water-resistant for active lifestyles.",
    specs: {
      "Water Resistance": "IPX7 Rating",
      "Connectivity": "Bluetooth 5.3",
      "Battery": "8 Hrs (32 with case)",
      "Audio Codec": "aptX Adaptive",
      "Drivers": "10mm Dynamic"
    }
  },
  {
    id: 3,
    name: "AURA Chrono Smartwatch",
    category: "Wearables",
    price: 249.99,
    rating: 4.7,
    ratingCount: 115,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop",
    description: "An elegant smartwatch that complements your style while monitoring health indicators. Featuring a vivid AMOLED display, heart rate monitor, sleep tracking, and custom watch face support.",
    specs: {
      "Display": "1.43\" AMOLED Touch Screen",
      "Sensors": "SpO2, Heart Rate, Gyro",
      "Battery Life": "Up to 10 Days",
      "Material": "Titanium Alloy Case",
      "Water Resistance": "5 ATM Waterproof"
    }
  },
  {
    id: 4,
    name: "AURA Pulse Smart Ring",
    category: "Wearables",
    price: 199.99,
    rating: 4.5,
    ratingCount: 74,
    badge: "",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop",
    description: "A lightweight titanium smart ring that measures sleep phases, activity levels, and body temperature. Designed for comfortable 24/7 wear and detailed wellness analysis.",
    specs: {
      "Material": "Grade 5 Titanium",
      "Thickness": "2.5 mm",
      "Water Resistance": "IP68 (Up to 50m)",
      "Weight": "4 grams",
      "Battery Life": "Up to 7 Days"
    }
  },
  {
    id: 5,
    name: "AURA Cyber Mechanical Keyboard",
    category: "Workspace",
    price: 179.99,
    rating: 4.9,
    ratingCount: 154,
    badge: "Staff Pick",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=400&auto=format&fit=crop",
    description: "Hot-swappable 75% mechanical keyboard featuring silent tactile switches, double-shot PBT keycaps, and custom RGB backlight patterns. Crafted with a heavy solid aluminum housing for zero flex.",
    specs: {
      "Layout": "75% ANSI Layout",
      "Switches": "Tactile Silent V3",
      "Material": "Anodized Aluminum",
      "Connectivity": "Wired USB-C / 2.4G / BT",
      "Keycaps": "Double-shot PBT"
    }
  },
  {
    id: 6,
    name: "AURA Horizon Desk Pad",
    category: "Workspace",
    price: 49.99,
    rating: 4.4,
    ratingCount: 61,
    badge: "",
    image: "https://images.unsplash.com/photo-1632292224971-0d45778bd364?q=80&w=400&auto=format&fit=crop",
    description: "Premium merino wool felt desk mat featuring a natural cork base to protect your workspace. Highly durable, anti-slip, and water-repellent coating.",
    specs: {
      "Material": "Merino Wool, Natural Cork",
      "Dimensions": "900 x 400 mm",
      "Thickness": "4 mm",
      "Features": "Anti-slip base, sewn edges",
      "Cleaning": "Spot clean only"
    }
  },
  {
    id: 7,
    name: "AURA Nova monitor Lightbar",
    category: "Workspace",
    price: 89.99,
    rating: 4.7,
    ratingCount: 83,
    badge: "Highly Rated",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop",
    description: "Asymmetric screen bar with wireless desktop control dial. Reduces screen glare, enhances color balance, and provides auto-dimming backlighting to reduce eye fatigue.",
    specs: {
      "Light Source": "Dual Color LED (2700K - 6500K)",
      "CRI": "Color Rendering Index Ra > 95",
      "Control": "Wireless 2.4G Rotary Dial",
      "Power": "USB-C Powered (5V/1A)",
      "Clamping": "Fits flat and curved screens"
    }
  },
  {
    id: 8,
    name: "AURA Apex Pro Mouse",
    category: "Workspace",
    price: 119.99,
    rating: 4.8,
    ratingCount: 112,
    badge: "Pro Series",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=400&auto=format&fit=crop",
    description: "Ultra-lightweight gaming mouse weighing only 58 grams. Equipped with optical micro-switches, a 26K DPI optical sensor, and a lag-free 4000Hz polling rate wireless connection.",
    specs: {
      "Weight": "58 grams",
      "Sensor": "Apex 26K Optical Sensor",
      "Polling Rate": "4000Hz Wireless / 8000Hz Wired",
      "Switches": "Optical V2 (90 Million Clicks)",
      "Battery Life": "Up to 80 Hours"
    }
  }
];

// ================= GLOBAL STATE =================
let cart = JSON.parse(localStorage.getItem("aura_cart")) || [];
let activeFilters = {
  search: "",
  categories: [],
  maxPrice: 500,
  minRating: 0
};
let currentView = "home";
let sortBy = "featured";

// ================= DOM ELEMENTS =================
const elements = {
  themeToggle: document.getElementById("themeToggle"),
  cartToggle: document.getElementById("cartToggle"),
  cartBadge: document.getElementById("cartBadge"),
  mobileMenuToggle: document.getElementById("mobileMenuToggle"),
  navMenu: document.getElementById("navMenu"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartClose: document.getElementById("cartClose"),
  appOverlay: document.getElementById("appOverlay"),
  mainHeader: document.getElementById("mainHeader"),
  logoLink: document.getElementById("logoLink"),
  
  // Views
  views: {
    home: document.getElementById("view-home"),
    shop: document.getElementById("view-shop"),
    about: document.getElementById("view-about"),
    checkout: document.getElementById("view-checkout")
  },
  
  // Shop View Elements
  productsGrid: document.getElementById("productsGrid"),
  resultsCount: document.getElementById("resultsCount"),
  searchBar: document.getElementById("searchBar"),
  categoryFilterContainer: document.getElementById("categoryFilterContainer"),
  priceSlider: document.getElementById("priceSlider"),
  priceMax: document.getElementById("priceMax"),
  ratingFilters: document.getElementsByName("ratingFilter"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  sortBy: document.getElementById("sortBy"),
  
  // Cart Drawer Elements
  cartItemsList: document.getElementById("cartItemsList"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartShipping: document.getElementById("cartShipping"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  continueShoppingBtn: document.getElementById("continueShoppingBtn"),
  
  // Quick View Modal
  quickViewModal: document.getElementById("quickViewModal"),
  modalClose: document.getElementById("modalClose"),
  modalBody: document.getElementById("modalBody"),
  
  // Checkout Elements
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutSummaryList: document.getElementById("checkoutSummaryList"),
  checkoutSubtotal: document.getElementById("checkoutSubtotal"),
  checkoutShipping: document.getElementById("checkoutShipping"),
  checkoutTax: document.getElementById("checkoutTax"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  
  // Order Success Modal
  successModal: document.getElementById("successModal"),
  successContinueBtn: document.getElementById("successContinueBtn"),
  successOrderNo: document.getElementById("successOrderNo"),
  
  // Buttons that navigate
  heroShopBtn: document.getElementById("heroShopBtn"),
  heroLearnBtn: document.getElementById("heroLearnBtn"),
  promoShopBtn: document.getElementById("promoShopBtn")
};

// ================= APP INITIALIZATION =================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initCategories();
  initCart();
  setupEventListeners();
  switchView("home");
  renderProducts();
});

// ================= THEME MANAGER =================
function initTheme() {
  const savedTheme = localStorage.getItem("aura_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("aura_theme", newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const icon = elements.themeToggle.querySelector("i");
  if (theme === "dark") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

// ================= NAVIGATION ROUTER =================
function switchView(viewName) {
  currentView = viewName;
  
  // Update view classes
  Object.keys(elements.views).forEach(key => {
    if (key === viewName) {
      elements.views[key].classList.add("active");
    } else {
      elements.views[key].classList.remove("active");
    }
  });

  // Update navbar links active state
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("data-view") === viewName) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
  
  // Close drawers & mobile menu
  closeDrawers();
}

function closeDrawers() {
  elements.cartDrawer.classList.remove("open");
  elements.navMenu.classList.remove("open");
  elements.appOverlay.classList.remove("active");
  elements.quickViewModal.classList.remove("active");
  elements.successModal.classList.remove("active");
}

// ================= CATEGORY FILTER INITIALIZER =================
function initCategories() {
  const categories = [...new Set(PRODUCTS.map(p => p.category))];
  elements.categoryFilterContainer.innerHTML = categories.map(cat => `
    <label class="filter-label">
      <input type="checkbox" class="cat-checkbox" value="${cat}">
      <span class="checkbox-custom"></span>
      <span>${cat}</span>
    </label>
  `).join("");
}

// ================= RENDER CATALOG PRODUCTS =================
function renderProducts() {
  if (!elements.productsGrid) return;

  // Filter products
  let filtered = PRODUCTS.filter(prod => {
    // Search filter
    const matchesSearch = prod.name.toLowerCase().includes(activeFilters.search.toLowerCase()) || 
                          prod.description.toLowerCase().includes(activeFilters.search.toLowerCase());
    
    // Category filter
    const matchesCategory = activeFilters.categories.length === 0 || activeFilters.categories.includes(prod.category);
    
    // Price filter
    const matchesPrice = prod.price <= activeFilters.maxPrice;
    
    // Rating filter
    const matchesRating = prod.rating >= activeFilters.minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  // Sort products
  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Update results count
  elements.resultsCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

  // Build grid output
  if (filtered.length === 0) {
    elements.productsGrid.innerHTML = `
      <div class="no-products">
        <i class="fa-solid fa-cube"></i>
        <h3>No Products Found</h3>
        <p>Try refining your search terms or clearing current filters.</p>
      </div>
    `;
    return;
  }

  elements.productsGrid.innerHTML = filtered.map(prod => `
    <div class="product-card" data-id="${prod.id}">
      ${prod.badge ? `<span class="product-badge">${prod.badge}</span>` : ""}
      <div class="product-img-container">
        <img src="${prod.image}" alt="${prod.name}" class="product-img">
        <div class="product-quick-view">
          <button class="btn-quick-view" onclick="showQuickView(${prod.id})">
            <i class="fa-solid fa-eye"></i> Quick View
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-cat">${prod.category}</span>
        <h3 class="product-name" onclick="showQuickView(${prod.id})">${prod.name}</h3>
        <div class="rating-stars">
          ${renderStars(prod.rating)}
          <span class="rating-count">(${prod.ratingCount})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${prod.price.toFixed(2)}</span>
          <button class="btn-add-cart" onclick="addToCart(${prod.id})" title="Add to Cart">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function renderStars(rating) {
  let stars = "";
  const floor = Math.floor(rating);
  for (let i = 1; i <= 5; i++) {
    if (i <= floor) {
      stars += `<i class="fa-solid fa-star"></i>`;
    } else if (i - rating < 1) {
      stars += `<i class="fa-solid fa-star-half-stroke"></i>`;
    } else {
      stars += `<i class="fa-regular fa-star"></i>`;
    }
  }
  return stars;
}

// ================= SHOPPING CART STATE MANAGEMENT =================
function initCart() {
  updateCart();
}

window.addToCart = function(productId, qty = 1) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    const product = PRODUCTS.find(p => p.id === productId);
    cart.push({ ...product, qty });
  }
  
  updateCart();
  openCartDrawer();
  
  // Subtle animation on the cart badge
  elements.cartBadge.style.animation = 'none';
  setTimeout(() => elements.cartBadge.style.animation = '', 10);
};

window.removeFromCart = function(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
};

window.changeQty = function(productId, delta) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += delta;
    if (existing.qty <= 0) {
      cart = cart.filter(item => item.id !== productId);
    }
  }
  updateCart();
};

function updateCart() {
  localStorage.setItem("aura_cart", JSON.stringify(cart));
  
  // Update badge count
  const count = cart.reduce((total, item) => total + item.qty, 0);
  if (count > 0) {
    elements.cartBadge.textContent = count;
    elements.cartBadge.style.display = "flex";
  } else {
    elements.cartBadge.style.display = "none";
  }

  // Calculate pricing values
  const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const total = subtotal + shipping;

  // Render Cart Drawer Contents
  if (cart.length === 0) {
    elements.cartItemsList.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-bag-shopping"></i>
        <h3 class="cart-empty-title">Your Cart is Empty</h3>
        <p class="cart-empty-text">Looks like you haven't added any premium gear to your bag yet.</p>
        <button class="btn btn-primary" onclick="switchView('shop')">Explore Shop</button>
      </div>
    `;
    elements.cartSubtotal.textContent = "$0.00";
    elements.cartShipping.textContent = "FREE";
    elements.cartTotal.textContent = "$0.00";
  } else {
    elements.cartItemsList.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img-wrap">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        </div>
        <div class="cart-item-details">
          <div>
            <h4 class="cart-item-title">${item.name}</h4>
            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
          </div>
          <div class="cart-item-controls">
            <div class="quantity-selector">
              <button class="quantity-btn" onclick="changeQty(${item.id}, -1)">-</button>
              <span class="quantity-value">${item.qty}</span>
              <button class="quantity-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove item">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `).join("");

    elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    elements.cartShipping.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    elements.cartTotal.textContent = `$${total.toFixed(2)}`;
  }

  // Sync with Checkout Summary Page if user navigates there
  syncCheckoutSummary(subtotal, shipping);
}

function openCartDrawer() {
  elements.cartDrawer.classList.add("open");
  elements.appOverlay.classList.add("active");
}

// ================= CHECKOUT DETAILS MANAGER =================
function syncCheckoutSummary(subtotal, shipping) {
  if (!elements.checkoutSummaryList) return;

  if (cart.length === 0) {
    elements.checkoutSummaryList.innerHTML = `<p style="color:var(--text-secondary); text-align:center; padding: 20px 0;">No items in cart</p>`;
    elements.checkoutSubtotal.textContent = "$0.00";
    elements.checkoutShipping.textContent = "FREE";
    elements.checkoutTax.textContent = "$0.00";
    elements.checkoutTotal.textContent = "$0.00";
    return;
  }

  // Render list of items
  elements.checkoutSummaryList.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-info">
        <div class="checkout-item-thumb">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div>
          <h4 class="checkout-item-name">${item.name}</h4>
          <span class="checkout-item-qty">Qty: ${item.qty}</span>
        </div>
      </div>
      <span class="checkout-item-price">$${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join("");

  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  elements.checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  elements.checkoutShipping.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  elements.checkoutTax.textContent = `$${tax.toFixed(2)}`;
  elements.checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

// ================= PRODUCT DETAIL QUICK VIEW =================
window.showQuickView = function(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  // Formulate specification rows
  const specRows = Object.entries(prod.specs).map(([label, val]) => `
    <div class="spec-item">
      <span class="spec-label">${label}</span>
      <span class="spec-value">${val}</span>
    </div>
  `).join("");

  elements.modalBody.innerHTML = `
    <div class="product-details-grid">
      <div class="details-gallery">
        <div class="details-main-img-wrap">
          <img src="${prod.image}" alt="${prod.name}" class="details-main-img">
        </div>
      </div>
      <div class="details-content">
        <span class="details-cat">${prod.category}</span>
        <h2 class="details-title">${prod.name}</h2>
        <div class="rating-stars" style="margin-bottom: 12px;">
          ${renderStars(prod.rating)}
          <span class="rating-count">(${prod.ratingCount} Customer reviews)</span>
        </div>
        <div class="details-price">$${prod.price.toFixed(2)}</div>
        <p class="details-desc">${prod.description}</p>
        
        <div class="details-specs">
          <h4 class="details-specs-title">Technical Specifications</h4>
          <div class="spec-list">
            ${specRows}
          </div>
        </div>
        
        <div class="details-action-bar">
          <button class="btn btn-primary" onclick="addToCart(${prod.id}); closeDrawers();" style="flex-grow:1;">
            <i class="fa-solid fa-bag-shopping"></i> Add to Bag
          </button>
        </div>
      </div>
    </div>
  `;

  elements.quickViewModal.classList.add("active");
  elements.appOverlay.classList.add("active");
};

// ================= REGISTER EVENT LISTENERS =================
function setupEventListeners() {
  // Navigation switcher
  document.querySelectorAll(".nav-menu .nav-link, .logo, .footer-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.getAttribute("data-view") || "home";
      switchView(view);
    });
  });

  // Logo link goes home
  elements.logoLink.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
  });

  // Hero page shop button
  elements.heroShopBtn.addEventListener("click", () => switchView("shop"));
  elements.promoShopBtn.addEventListener("click", () => {
    switchView("shop");
    sortBy = "featured";
    elements.sortBy.value = "featured";
    // Pre-populate search with cyber or keyboard
    activeFilters.search = "Keyboard";
    elements.searchBar.value = "Keyboard";
    renderProducts();
  });
  elements.heroLearnBtn.addEventListener("click", () => switchView("about"));

  // Theme Toggler
  elements.themeToggle.addEventListener("click", toggleTheme);

  // Cart open/close triggers
  elements.cartToggle.addEventListener("click", openCartDrawer);
  elements.cartClose.addEventListener("click", closeDrawers);
  elements.continueShoppingBtn.addEventListener("click", closeDrawers);
  
  // Overlay click closes everything
  elements.appOverlay.addEventListener("click", closeDrawers);
  
  // Close Modals
  elements.modalClose.addEventListener("click", closeDrawers);

  // Mobile navigation drawer toggle
  elements.mobileMenuToggle.addEventListener("click", () => {
    elements.navMenu.classList.toggle("open");
    elements.appOverlay.classList.toggle("active");
  });

  // Sticky header scroll behavior
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      elements.mainHeader.classList.add("scrolled");
    } else {
      elements.mainHeader.classList.remove("scrolled");
    }
  });

  // --- FILTER CHANGES HANDLERS ---
  // Search
  elements.searchBar.addEventListener("input", (e) => {
    activeFilters.search = e.target.value.trim();
    renderProducts();
  });

  // Price Slider
  elements.priceSlider.addEventListener("input", (e) => {
    const val = parseInt(e.target.value);
    activeFilters.maxPrice = val;
    elements.priceMax.value = val;
    renderProducts();
  });

  // Category Checkboxes
  elements.categoryFilterContainer.addEventListener("change", () => {
    const checked = Array.from(document.querySelectorAll(".cat-checkbox:checked")).map(cb => cb.value);
    activeFilters.categories = checked;
    renderProducts();
  });

  // Rating Radio options
  Array.from(elements.ratingFilters).forEach(radio => {
    radio.addEventListener("change", (e) => {
      activeFilters.minRating = parseFloat(e.target.value);
      renderProducts();
    });
  });

  // Clear Filters
  elements.clearFiltersBtn.addEventListener("click", () => {
    activeFilters.search = "";
    activeFilters.categories = [];
    activeFilters.maxPrice = 500;
    activeFilters.minRating = 0;
    
    // Sync DOM filters
    elements.searchBar.value = "";
    elements.priceSlider.value = 500;
    elements.priceMax.value = 500;
    
    document.querySelectorAll(".cat-checkbox").forEach(cb => cb.checked = false);
    document.getElementsByName("ratingFilter")[0].checked = true; // Set to All
    
    renderProducts();
  });

  // Sort Selector
  elements.sortBy.addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Cart Checkout navigation button
  elements.checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty! Add products first before checking out.");
      return;
    }
    switchView("checkout");
  });

  // Checkout form submit
  elements.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Trigger Success Modal
    const orderNumber = "AUR-" + Math.floor(100000 + Math.random() * 900000);
    elements.successOrderNo.textContent = "#" + orderNumber;
    
    elements.successModal.classList.add("active");
    elements.appOverlay.classList.add("active");
    
    // Reset Cart
    cart = [];
    updateCart();
    elements.checkoutForm.reset();
  });

  // Continue shopping button in order success splash screen
  elements.successContinueBtn.addEventListener("click", () => {
    closeDrawers();
    switchView("shop");
  });

  // Category card homepage navigations
  document.querySelectorAll(".categories-grid .category-card").forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-category");
      switchView("shop");
      
      // Clear other filters, select this category checkbox
      activeFilters.search = "";
      elements.searchBar.value = "";
      activeFilters.maxPrice = 500;
      elements.priceSlider.value = 500;
      elements.priceMax.value = 500;
      activeFilters.minRating = 0;
      document.getElementsByName("ratingFilter")[0].checked = true;

      activeFilters.categories = [cat];
      document.querySelectorAll(".cat-checkbox").forEach(cb => {
        cb.checked = (cb.value === cat);
      });

      renderProducts();
    });
  });
}
