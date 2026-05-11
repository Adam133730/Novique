// ===========================
// Novique — Main Application
// ===========================

const Novique = {
  // ---- State ----
  state: {
    lang: localStorage.getItem('novique_lang') || 'pl',
    cart: JSON.parse(localStorage.getItem('novique_cart') || '[]'),
    coupon: localStorage.getItem('novique_coupon') || null,
  },

  // ---- Init ----
  init() {
    this.applyLanguage(this.state.lang);
    this.bindLanguageSwitch();
    this.updateCartBadge();
    this.bindNewsletterForms();
    this.bindMenuToggle();
  },

  // ---- Translation ----
  t(key) {
    const dict = translations[this.state.lang] || translations.pl;
    return dict[key] || translations.en[key] || key;
  },

  applyLanguage(lang) {
    this.state.lang = lang;
    localStorage.setItem('novique_lang', lang);
    document.documentElement.lang = lang;

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const txt = this.t(key);
      // Some keys contain HTML (like agreements with anchor tags)
      if (/<[a-z][\s\S]*>/i.test(txt)) {
        el.innerHTML = txt;
      } else {
        el.textContent = txt;
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria')));
    });

    // Toggle active class on lang switcher
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Page-specific rerenders
    if (typeof renderProductGrid === 'function') renderProductGrid();
    if (typeof renderProductDetail === 'function') renderProductDetail();
    if (typeof renderCart === 'function') renderCart();
    if (typeof renderCheckout === 'function') renderCheckout();
  },

  bindLanguageSwitch() {
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.applyLanguage(btn.getAttribute('data-lang'));
      });
    });
  },

  bindMenuToggle() {
    const toggle = document.querySelector('.menu-toggle');
    const navLeft = document.querySelector('.nav-left');
    if (!toggle || !navLeft) return;
    toggle.addEventListener('click', () => {
      const isOpen = navLeft.style.display === 'flex';
      navLeft.style.display = isOpen ? '' : 'flex';
      navLeft.style.position = 'absolute';
      navLeft.style.top = '100%';
      navLeft.style.left = '0';
      navLeft.style.right = '0';
      navLeft.style.background = 'var(--bg)';
      navLeft.style.flexDirection = 'column';
      navLeft.style.padding = '1.5rem';
      navLeft.style.borderBottom = '1px solid var(--line-soft)';
    });
  },

  bindNewsletterForms() {
    document.querySelectorAll('.newsletter-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]')?.value;
        if (email) {
          this.toast(this.state.lang === 'pl' ? 'Dziękujemy za zapis!' : 'Thank you for subscribing!');
          form.reset();
        }
      });
    });
  },

  // ---- Cart ----
  addToCart(productId, qty = 1) {
    const existing = this.state.cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.state.cart.push({ id: productId, qty });
    }
    this.persistCart();
    this.updateCartBadge();
    const product = products.find(p => p.id === productId);
    if (product) {
      const name = product.name[this.state.lang];
      const msg = this.state.lang === 'pl' ? `Dodano: ${name}` : `Added: ${name}`;
      this.toast(msg);
    }
  },

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter(i => i.id !== productId);
    this.persistCart();
    this.updateCartBadge();
    if (typeof renderCart === 'function') renderCart();
  },

  updateQty(productId, qty) {
    const item = this.state.cart.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.persistCart();
      this.updateCartBadge();
      if (typeof renderCart === 'function') renderCart();
    }
  },

  clearCart() {
    this.state.cart = [];
    this.state.coupon = null;
    localStorage.removeItem('novique_cart');
    localStorage.removeItem('novique_coupon');
    this.updateCartBadge();
  },

  persistCart() {
    localStorage.setItem('novique_cart', JSON.stringify(this.state.cart));
  },

  cartItemCount() {
    return this.state.cart.reduce((s, i) => s + i.qty, 0);
  },

  cartSubtotal() {
    return this.state.cart.reduce((s, i) => {
      const p = products.find(pr => pr.id === i.id);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
  },

  cartDiscount() {
    if (!this.state.coupon) return 0;
    const sub = this.cartSubtotal();
    const c = this.validateCoupon(this.state.coupon);
    if (!c) return 0;
    return c.type === 'pct' ? Math.round(sub * c.value / 100) : c.value;
  },

  cartShipping() {
    const sub = this.cartSubtotal() - this.cartDiscount();
    return sub >= 250 || this.state.cart.length === 0 ? 0 : 19;
  },

  cartTotal() {
    return Math.max(0, this.cartSubtotal() - this.cartDiscount()) + this.cartShipping();
  },

  validateCoupon(code) {
    const coupons = {
      'WELCOME10': { type: 'pct', value: 10, label: '10%' },
      'NOVIQUE15': { type: 'pct', value: 15, label: '15%' },
      'GDANSK': { type: 'pct', value: 20, label: '20%' }
    };
    return coupons[code?.toUpperCase()] || null;
  },

  applyCoupon(code) {
    const c = this.validateCoupon(code);
    if (c) {
      this.state.coupon = code.toUpperCase();
      localStorage.setItem('novique_coupon', this.state.coupon);
      this.toast(this.state.lang === 'pl' ? `Kod ${c.label} aktywowany` : `Code ${c.label} applied`);
      return true;
    } else {
      this.toast(this.state.lang === 'pl' ? 'Nieprawidłowy kod' : 'Invalid code');
      return false;
    }
  },

  updateCartBadge() {
    const count = this.cartItemCount();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  },

  // ---- Format ----
  formatPrice(amount) {
    return `${amount.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} zł`;
  },

  // ---- Toast ----
  toast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg><span></span>';
      document.body.appendChild(toast);
    }
    toast.querySelector('span').textContent = msg;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  },

  // ---- Product card renderer (shared) ----
  productCardHTML(p) {
    const lang = this.state.lang;
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
    const badge = p.badge ? `<span class="product-badge ${p.badgeClass || ''}">${p.badge[lang]}</span>` : '';
    const cat = lang === 'pl'
      ? (p.category === 'skincare' ? 'Pielęgnacja' : 'Suplementy')
      : (p.category === 'skincare' ? 'Skincare' : 'Supplements');
    return `
      <article class="product-card">
        <a href="product.html?id=${p.id}" class="product-card-link">
          <div class="product-card-image">
            ${badge}
            <img src="${p.images[0]}" alt="${p.name[lang]}" loading="lazy" />
          </div>
          <div class="product-card-body">
            <div class="product-category">${cat}</div>
            <h3>${p.name[lang]}</h3>
            <p class="product-card-desc">${p.shortDesc[lang]}</p>
            <div class="product-card-footer">
              <div class="product-price">${this.formatPrice(p.price)}<small>/ ${p.volume}</small></div>
              <div class="product-rating"><span class="stars">${stars}</span> ${p.rating}</div>
            </div>
          </div>
        </a>
      </article>
    `;
  }
};

// ===========================
// Shared header injector
// ===========================
function injectHeader(activePage) {
  return `
    <div class="topbar">
      <div class="container">
        <span data-i18n="topbar.announcement"></span> ·
        <a href="consultation.html" data-i18n="topbar.consult_link"></a>
      </div>
    </div>
    <header class="site-header">
      <nav class="nav" aria-label="Primary">
        <div class="nav-left">
          <a href="products.html?cat=skincare" class="nav-link ${activePage === 'skincare' ? 'active' : ''}" data-i18n="nav.skincare"></a>
          <a href="products.html?cat=supplements" class="nav-link ${activePage === 'supplements' ? 'active' : ''}" data-i18n="nav.supplements"></a>
          <a href="philosophy.html" class="nav-link ${activePage === 'philosophy' ? 'active' : ''}" data-i18n="nav.philosophy"></a>
          <a href="consultation.html" class="nav-link ${activePage === 'consultation' ? 'active' : ''}" data-i18n="nav.consultation"></a>
        </div>
        <a href="index.html" class="logo" aria-label="Novique — home">
          Novique
          <small data-i18n="logo.subtitle"></small>
        </a>
        <div class="nav-right">
          <div class="lang-switch">
            <button data-lang="pl">PL</button>
            <span class="divider">/</span>
            <button data-lang="en">EN</button>
          </div>
          <div class="nav-icons">
            <button class="icon-btn" aria-label="Search" data-i18n-aria="nav.search">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
            <a href="cart.html" class="icon-btn" aria-label="Cart" data-i18n-aria="nav.cart">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              <span class="cart-count">0</span>
            </a>
            <button class="menu-toggle" aria-label="Menu"><span></span></button>
          </div>
        </div>
      </nav>
    </header>
  `;
}

function injectFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo">Novique<small data-i18n="logo.subtitle"></small></div>
            <p data-i18n="footer.tagline"></p>
            <div class="social-icons">
              <a href="#" aria-label="Instagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="#" aria-label="Facebook"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
              <a href="#" aria-label="YouTube"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg></a>
            </div>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.shop"></h4>
            <ul>
              <li><a href="products.html?cat=skincare" data-i18n="nav.skincare"></a></li>
              <li><a href="products.html?cat=supplements" data-i18n="nav.supplements"></a></li>
              <li><a href="products.html" data-i18n="footer.journal"></a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.about"></h4>
            <ul>
              <li><a href="philosophy.html" data-i18n="footer.philosophy"></a></li>
              <li><a href="consultation.html" data-i18n="footer.clinic"></a></li>
              <li><a href="#" data-i18n="footer.our_story"></a></li>
              <li><a href="#" data-i18n="footer.contact"></a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.help"></h4>
            <ul>
              <li><a href="#" data-i18n="footer.shipping"></a></li>
              <li><a href="#" data-i18n="footer.returns"></a></li>
              <li><a href="#" data-i18n="footer.faq"></a></li>
              <li><a href="#" data-i18n="footer.contact"></a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span data-i18n="footer.copyright"></span>
          <div class="footer-bottom-links">
            <a href="#" data-i18n="footer.terms"></a>
            <a href="#" data-i18n="footer.privacy"></a>
            <a href="#" data-i18n="footer.cookies"></a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  if (headerSlot) headerSlot.outerHTML = injectHeader(headerSlot.dataset.active || '');
  if (footerSlot) footerSlot.outerHTML = injectFooter();
  Novique.init();
});
