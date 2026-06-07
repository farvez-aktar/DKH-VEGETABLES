/* ============================================================
   DKH VEGETABLES - JavaScript
   ============================================================ */

// ---- Default Products Data ----
const DEFAULT_PRODUCTS = [
  { id: "1",  name: "Potato",                  category: "root",   image: "images/Potato.jpg",                      description: "Premium grade • Bulk orders welcome",         tags: ["Root",      "Year Round"], featured: false },
  { id: "2",  name: "Onion (Neerulli)",         category: "root",   image: "images/Onion - Neerulli.jpeg",           description: "Red & white varieties • Bulk orders welcome", tags: ["Root",      "Year Round"], featured: false },
  { id: "3",  name: "Carrot",                   category: "root",   image: "images/carrot.png",                      description: "Fresh desi carrots • Bulk orders welcome",    tags: ["Root",      "Winter"],     featured: false },
  { id: "4",  name: "Garlic (Bellulli)",        category: "root",   image: "images/garlic - Bellulli.png",           description: "Fresh & dried • Bulk orders welcome",         tags: ["Root",      "Year Round"], featured: false },
  { id: "5",  name: "Radish",                   category: "root",   image: "images/Radish.jpg",                      description: "White & red varieties • Bulk orders welcome", tags: ["Root",      "Winter"],     featured: false },
  { id: "6",  name: "Beetroot",                 category: "root",   image: "images/Beetrot.jpg",                     description: "Farm fresh • Bulk orders welcome",             tags: ["Root",      "Seasonal"],   featured: false },
  { id: "7",  name: "Sweet Potato (Genasu)",    category: "root",   image: "images/Genasu - Sweet Potato.jpg",       description: "Fresh & organic • Bulk orders welcome",       tags: ["Root",      "Seasonal"],   featured: false },
  { id: "8",  name: "Cassava (Maragenasu)",     category: "root",   image: "images/Maragenasu - cassava.jpg",        description: "Farm fresh • Bulk orders welcome",             tags: ["Root",      "Year Round"], featured: false },
  { id: "9",  name: "Ginger (Shunti)",          category: "root",   image: "images/Ginger - Shunti.jpg",             description: "Fresh & dry • Bulk orders welcome",           tags: ["Root",      "Year Round"], featured: false },
  { id: "10", name: "Cabbage",                  category: "leafy",  image: "images/Cabbage.jpg",                     description: "Green & purple • Bulk orders welcome",        tags: ["Leafy",     "Winter"],     featured: false },
  { id: "11", name: "Broccoli",                 category: "leafy",  image: "images/broccoli.png",                    description: "Fresh florets • Bulk orders welcome",          tags: ["Leafy",     "Premium"],    featured: false },
  { id: "12", name: "Spinach",                  category: "leafy",  image: "images/spinach.png",                     description: "Fresh bunches • Bulk orders welcome",          tags: ["Leafy",     "Daily Fresh"],featured: false },
  { id: "13", name: "Coriander (Malli Soppu)", category: "leafy",  image: "images/coriander - Malli Soppu.png",     description: "Fresh bunches • Bulk orders welcome",          tags: ["Leafy",     "Daily Fresh"],featured: false },
  { id: "14", name: "Mint Leaves",              category: "leafy",  image: "images/Mint Leaves.jpg",                 description: "Fresh & aromatic • Bulk orders welcome",      tags: ["Leafy",     "Daily Fresh"],featured: false },
  { id: "15", name: "Cauliflower",              category: "leafy",  image: "images/Qualiflower.jpg",                 description: "White & fresh • Bulk orders welcome",          tags: ["Leafy",     "Winter"],     featured: false },
  { id: "16", name: "Tomato",                   category: "fruit",  image: "images/tomato.png",                      description: "Hybrid grade A • Bulk orders welcome",        tags: ["Fruit Veg", "Year Round"], featured: false },
  { id: "17", name: "Capsicum",                 category: "fruit",  image: "images/capsicum.png",                    description: "Red, yellow, green • Bulk orders welcome",    tags: ["Fruit Veg", "Premium"],    featured: true,  badge: "Best Seller" },
  { id: "18", name: "Brinjal",                  category: "fruit",  image: "images/brinjal.png",                     description: "Long & round • Bulk orders welcome",           tags: ["Fruit Veg", "Seasonal"],   featured: false },
  { id: "19", name: "Green Chilli",             category: "fruit",  image: "images/chilli.png",                      description: "Long & short • Bulk orders welcome",           tags: ["Fruit Veg", "Year Round"], featured: false },
  { id: "20", name: "Pumpkin (Cheenikaayi)",    category: "fruit",  image: "images/Pumpkin - Cheenikaayi.jpeg",      description: "Farm fresh • Bulk orders welcome",             tags: ["Fruit Veg", "Seasonal"],   featured: false },
  { id: "21", name: "Sweet Corn",               category: "exotic", image: "images/corn.png",                        description: "Tender ears • Bulk orders welcome",            tags: ["Exotic",    "Seasonal"],   featured: false },
  { id: "22", name: "Lady Finger (Bendekaayi)", category: "exotic", image: "images/ladyfinger-Bendekaayi.png",       description: "Tender okra • Bulk orders welcome",            tags: ["Exotic",    "Summer"],     featured: false },
  { id: "23", name: "Cucumber",                 category: "exotic", image: "images/cucumber.png",                    description: "Salad & field grade • Bulk orders welcome",   tags: ["Exotic",    "Summer"],     featured: false },
  { id: "24", name: "Peas (Green)",             category: "exotic", image: "images/Peas.jpg",                        description: "Fresh & tender • Bulk orders welcome",        tags: ["Exotic",    "Winter"],     featured: false },
  { id: "25", name: "Beans NZ",                 category: "exotic", image: "images/Beans NZ.jpg",                   description: "Fresh & crisp • Bulk orders welcome",          tags: ["Exotic",    "Seasonal"],   featured: false },
  { id: "26", name: "Beans Ring",               category: "exotic", image: "images/Beans Ring.jpg",                 description: "Fresh & crisp • Bulk orders welcome",          tags: ["Exotic",    "Seasonal"],   featured: false },
  { id: "27", name: "Drumstick (Nuggekaayi)",   category: "exotic", image: "images/Drumstick - Nuggekaayi.jpg",     description: "Fresh & tender • Bulk orders welcome",        tags: ["Exotic",    "Year Round"], featured: false },
  { id: "28", name: "Mushroom",                 category: "exotic", image: "images/Mushroom.jpg",                   description: "Button & oyster • Bulk orders welcome",        tags: ["Exotic",    "Premium"],    featured: false }
];

const PRODUCTS_KEY = 'dkh_products';
const CART_KEY     = 'dkh_cart';
const MIN_QTY      = 1;   // minimum order quantity in kg
const DEFAULT_QTY  = 1;   // default qty when first added

// ---- Load / initialise products from localStorage ----
let products = (() => {
  try {
    const stored = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
    return (Array.isArray(stored) && stored.length > 0) ? stored : null;
  } catch (e) { return null; }
})();
if (!products) {
  products = DEFAULT_PRODUCTS;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

// ---- Cart state ----
let cart = (() => {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
})();
let isCartMode = true;

// ---- Current active filter ----
let activeFilter = 'all';

/* ============================================================
   CART HELPERS
   ============================================================ */
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

window.openCartDrawer = function () {
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartDrawerBackdrop')?.classList.add('open');
  renderCartDrawer();
};

window.closeCartDrawer = function () {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartDrawerBackdrop')?.classList.remove('open');
};

window.addToCart = function (productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, name: product.name, category: product.category, image: product.image, quantity: DEFAULT_QTY });
  }
  isCartMode = true;
  saveCart();
  updateCartBadge();
  updateOrderSummary();
  // Update only this card's action area — no full re-render
  updateSingleCardAction(productId);
};

window.removeFromCart = function (productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartBadge();
  updateOrderSummary();
  renderCartDrawer();        // refresh drawer if open
  updateSingleCardAction(productId); // flip card back to "Add to Order"
};

window.changeQty = function (productId, delta, source) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.quantity = Math.max(MIN_QTY, item.quantity + delta);
  saveCart();
  updateCartBadge();
  updateOrderSummary();
  if (source === 'card') {
    // update only the qty input on the card — no full re-render
    const card = document.querySelector(`.product-card[data-id="${productId}"]`);
    if (card) {
      const input = card.querySelector('.qty-input');
      if (input) input.value = item.quantity;
    }
  } else {
    // update only that drawer row
    const row = document.querySelector(`.cart-item[data-id="${productId}"]`);
    if (row) {
      const input = row.querySelector('.qty-input');
      if (input) input.value = item.quantity;
    }
  }
};

window.setQty = function (productId, val, source) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  let parsed = parseInt(val);
  if (isNaN(parsed) || parsed < MIN_QTY) parsed = MIN_QTY;
  item.quantity = parsed;
  saveCart();
  updateCartBadge();
  updateOrderSummary();
  // just keep focus on the input — no re-render needed
};

/* Sync qty from an input blur/change without re-rendering everything */
window.syncQtyInput = function (productId, inputEl, source) {
  setQty(productId, inputEl.value, source);
};

/* ============================================================
   SINGLE CARD ACTION UPDATE
   (avoids full grid re-render on add/remove)
   ============================================================ */
function updateSingleCardAction(productId) {
  const card = document.querySelector(`.product-card[data-id="${productId}"]`);
  if (!card) return;

  const actionWrapper = card.querySelector('.card-action-wrapper');
  if (!actionWrapper) return;

  const item = cart.find(i => i.id === productId);
  if (item) {
    actionWrapper.innerHTML = buildQtySelector(productId, item.quantity, 'card');
  } else {
    actionWrapper.innerHTML = buildAddButton(productId);
  }
}

function buildAddButton(productId) {
  return `<button class="btn-product add-to-order-btn" onclick="addToCart('${productId}')">
    Add to Order <i class="fas fa-plus" style="margin-left:6px;font-size:.75rem;"></i>
  </button>`;
}

function buildQtySelector(productId, quantity, source) {
  return `<div class="quantity-selector-card">
    <button class="qty-btn" onclick="changeQty('${productId}', -1, '${source}')">−</button>
    <input type="number" class="qty-input" value="${quantity}" min="${MIN_QTY}"
      onchange="syncQtyInput('${productId}', this, '${source}')"
      onblur="syncQtyInput('${productId}', this, '${source}')" />
    <span class="qty-unit">kg</span>
    <button class="qty-btn" onclick="changeQty('${productId}', 1, '${source}')">+</button>
    <button class="qty-remove-btn" onclick="removeFromCart('${productId}')" title="Remove">
      <i class="fas fa-trash-alt"></i>
    </button>
  </div>`;
}

/* ============================================================
   RENDER PRODUCTS GRID
   ============================================================ */
window.renderProducts = function (filterCategory) {
  if (filterCategory !== undefined) activeFilter = filterCategory;

  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = '';

  products.forEach(product => {
    if (activeFilter !== 'all' && product.category !== activeFilter) return;

    const item = cart.find(i => i.id === product.id);

    const tagsArr = Array.isArray(product.tags)
      ? product.tags
      : (product.tags ? String(product.tags).split(',').map(t => t.trim()) : []);

    const tagsHTML   = tagsArr.map(t => `<span>${t}</span>`).join('');
    const badgeHTML  = product.featured
      ? `<div class="product-badge">${product.badge || 'Best Seller'}</div>`
      : '';
    const actionHTML = item
      ? buildQtySelector(product.id, item.quantity, 'card')
      : buildAddButton(product.id);

    const card = document.createElement('div');
    card.className = `product-card${product.featured ? ' featured' : ''}`;
    card.setAttribute('data-category', product.category);
    card.setAttribute('data-id', product.id);
    card.innerHTML = `
      ${badgeHTML}
      <img src="${product.image}" alt="${product.name}" class="product-img"
           onerror="this.src='images/Potato.jpg';this.onerror=null;" />
      <div class="product-info" style="display:flex;flex-direction:column;flex:1;">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-tags" style="margin-top:auto;">${tagsHTML}</div>
      </div>
      <div class="card-action-wrapper">${actionHTML}</div>
    `;
    grid.appendChild(card);
  });

  // Trigger AOS for newly added elements
  refreshAOS();
};

/* ============================================================
   CART DRAWER RENDER  (does NOT re-render on every qty change)
   ============================================================ */
function renderCartDrawer() {
  const body   = document.getElementById('cartDrawerBody');
  const footer = document.getElementById('cartDrawerFooter');
  const total  = document.getElementById('cartTotalItems');
  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty-state">
        <i class="fas fa-shopping-basket"></i>
        <p>Your basket is empty.<br>Add fresh vegetables from the products section!</p>
        <button class="btn-primary" onclick="closeCartDrawer()" style="padding:10px 24px;font-size:.85rem;margin-top:15px;">Browse Vegetables</button>
      </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';
  if (total)  total.textContent = `${cart.length} ${cart.length === 1 ? 'item' : 'items'}`;

  body.innerHTML = `<div class="cart-items-list">${cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img"
           onerror="this.src='images/Potato.jpg';this.onerror=null;" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
      </div>
      <div class="cart-item-qty">${buildQtySelector(item.id, item.quantity, 'drawer')}</div>
    </div>`).join('')}
  </div>`;
}

/* ============================================================
   CART BADGE
   ============================================================ */
function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = cart.length;

  const btn = document.getElementById('floatingCartBtn');
  if (btn) {
    btn.classList.remove('wiggle');
    void btn.offsetWidth;
    btn.classList.add('wiggle');
  }
}

/* ============================================================
   ORDER SUMMARY (contact form)
   ============================================================ */
window.updateOrderSummary = function () {
  const summaryGroup   = document.getElementById('cartSummaryGroup');
  const manualGroup    = document.getElementById('manualRequirementGroup');
  const summaryBox     = document.getElementById('orderSummaryBox');
  const backBtn        = document.getElementById('backToCartBtn');
  const textarea       = document.getElementById('requirement');
  if (!textarea) return;

  if (isCartMode && cart.length > 0) {
    if (summaryGroup) summaryGroup.style.display = 'block';
    if (manualGroup)  manualGroup.style.display  = 'none';
    if (backBtn)      backBtn.style.display       = 'inline-flex';

    const chipsHTML     = cart.map(i => `
      <div class="summary-item-chip">
        ${i.name}<span class="chip-qty">${i.quantity} kg</span>
      </div>`).join('');
    const formattedText = cart.map(i => `- ${i.name}: ${i.quantity} kg`).join('\n');

    if (summaryBox)  summaryBox.innerHTML = chipsHTML;
    textarea.value = formattedText;
    textarea.removeAttribute('required');
  } else {
    if (summaryGroup) summaryGroup.style.display = 'none';
    if (manualGroup)  manualGroup.style.display  = 'block';
    textarea.setAttribute('required', 'required');
    if (cart.length === 0 && textarea.value.trim().startsWith('-')) textarea.value = '';
    if (backBtn) backBtn.style.display = cart.length > 0 ? 'inline-flex' : 'none';
  }
};

window.switchToManualRequirement = function () { isCartMode = false; updateOrderSummary(); };
window.switchToCartRequirement   = function () { isCartMode = true;  updateOrderSummary(); };

/* ============================================================
   AOS  (re-runs on dynamically added cards)
   ============================================================ */
function refreshAOS() {
  document.querySelectorAll('[data-aos]').forEach(el => {
    const rect  = el.getBoundingClientRect();
    const delay = parseInt(el.getAttribute('data-aos-delay') || 0);
    if (rect.top < window.innerHeight - 60) {
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
}

/* ============================================================
   NAVBAR / SCROLL / HAMBURGER
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* Navbar scroll */
  const navbar      = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 60;
    navbar?.classList.toggle('scrolled', scrolled);
    scrollTopBtn?.classList.toggle('visible', scrolled);
    refreshAOS();
  });

  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Hamburger */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger?.addEventListener('click', () => navLinks?.classList.toggle('open'));
  navLinks?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );

  /* Nav highlight on scroll */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks?.querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  /* ---- Category filter tabs ---- */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.getAttribute('data-filter'));
    });
  });

  /* ---- Render products (initial load — all visible) ---- */
  renderProducts('all');
  updateCartBadge();
  updateOrderSummary();

  /* ---- Cart drawer controls ---- */
  document.getElementById('cartDrawerBackdrop')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cartCloseBtn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('floatingCartBtn')?.addEventListener('click', () => {
    openCartDrawer();
  });
  document.getElementById('confirmOrderBtn')?.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---- Counter animation ---- */
  const numberSection = document.querySelector('.numbers-section');
  let counted = false;
  if (numberSection) {
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        document.querySelectorAll('.number-val').forEach(el => {
          const target = parseInt(el.getAttribute('data-target'));
          const step   = target / (2000 / 16);
          let current  = 0;
          const timer  = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current).toLocaleString();
          }, 16);
        });
      }
    }, { threshold: 0.4 }).observe(numberSection);
  }

  /* ---- Contact form → WhatsApp ---- */
  const WHATSAPP_NUMBER = '919731979801';
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitBtn');

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const name        = document.getElementById('name').value.trim();
    const phone       = document.getElementById('phone').value.trim();
    const business    = document.getElementById('business').value.trim();
    const requirement = document.getElementById('requirement').value.trim();
    const message     = document.getElementById('message').value.trim();

    const waText =
`*New Order Enquiry - DKH Vegetables*

*Name:* ${name}
*Phone:* ${phone}
*Business:* ${business || 'Not specified'}
*Vegetables Required:*
${requirement}
*Notes:* ${message || 'None'}

_Sent via DKH Vegetables website_`;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening WhatsApp...';

    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank');
      submitBtn.innerHTML = 'Send Enquiry <i class="fas fa-paper-plane"></i>';
      submitBtn.disabled = false;
      formSuccess?.classList.add('show');
      contactForm.reset();
      // reset cart summary view too
      if (isCartMode && cart.length > 0) updateOrderSummary();
      setTimeout(() => formSuccess?.classList.remove('show'), 8000);
    }, 800);
  });

  /* ---- Dynamic styles ---- */
  const s = document.createElement('style');
  s.textContent = `
    @keyframes fadeInCard {
      from { opacity:0; transform:translateY(20px); }
      to   { opacity:1; transform:translateY(0);    }
    }
    .nav-links a.active { background:rgba(44,122,69,.1); color:#2d7a45; }
    @keyframes wiggle {
      0%   { transform:scale(1); }
      20%  { transform:scale(1.15) rotate(-5deg); }
      40%  { transform:scale(1.15) rotate(5deg); }
      60%  { transform:scale(1.1) rotate(-3deg); }
      80%  { transform:scale(1.05) rotate(2deg); }
      100% { transform:scale(1); }
    }
    .floating-cart-btn.wiggle { animation:wiggle .6s ease; }
  `;
  document.head.appendChild(s);

  /* Initial AOS pass */
  setTimeout(refreshAOS, 150);
});
