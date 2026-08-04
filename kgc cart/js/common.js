/* ====================================================================
   KGC CART — Common Navbar, Cart Drawer & Footer Renderer
   ==================================================================== */

const KGC_UI = (function() {

  function renderNavbar() {
    const user = KGC_STORE.getUser();
    const cartCount = KGC_STORE.getCart().reduce((sum, item) => sum + item.quantity, 0);
    const wishCount = KGC_STORE.getWishlist().length;

    const navHTML = `
      <header class="header-sticky">
        <div class="container">
          <div class="navbar">
            
            <!-- Brand Logo -->
            <a href="/index.html" class="brand-logo">
              <span class="brand-badge">🛒</span>
              <span>KGC <span style="color:var(--text-primary);">CART</span></span>
            </a>

            <!-- Nav Links -->
            <nav class="nav-links">
              <a href="/index.html" class="nav-link">Home</a>
              <a href="/shop.html" class="nav-link">Shop Catalog</a>
              <a href="/shop.html?featured=true" class="nav-link">Deals</a>
            </nav>

            <!-- Search Input -->
            <form id="global-search-form" style="flex:1; max-width: 360px; margin: 0 1rem;" onsubmit="KGC_UI.handleSearch(event)">
              <input
                type="text"
                id="global-search-input"
                class="input-control"
                placeholder="Search headphones, jackets, electronics..."
                style="border-radius: var(--radius-full); font-size: 0.85rem; padding: 0.5rem 1rem;"
              />
            </form>

            <!-- Action Icons -->
            <div class="nav-actions">
              
              <!-- Wishlist Icon -->
              <a href="/account.html?tab=wishlist" class="icon-btn" title="Wishlist">
                ❤️
                ${wishCount > 0 ? `<span class="badge-count rose">${wishCount}</span>` : ''}
              </a>

              <!-- Cart Drawer Icon -->
              <button onclick="KGC_UI.toggleCartDrawer()" class="icon-btn" title="Shopping Cart">
                🛒
                ${cartCount > 0 ? `<span class="badge-count">${cartCount}</span>` : ''}
              </button>

              <!-- Theme Switcher -->
              <button onclick="ThemeEngine.toggle(); KGC_UI.refreshNavbar();" class="icon-btn" title="Toggle Light/Dark Theme">
                ${ThemeEngine.get() === 'dark' ? '☀️' : '🌙'}
              </button>

              <!-- User Session -->
              ${user ? `
                <div style="position:relative; display:inline-block;">
                  <button onclick="KGC_UI.toggleUserMenu()" style="display:flex; align-items:center; gap:0.5rem; padding:0.3rem 0.6rem; border:1px solid var(--border-color); border-radius:var(--radius-full); font-size:0.8rem; font-weight:700;">
                    <img src="${user.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}" style="width:24px; height:24px; border-radius:50%; object-fit:cover;" />
                    <span>${user.firstName || 'User'}</span>
                  </button>
                  <div id="user-dropdown-menu" style="display:none; position:absolute; right:0; top:110%; width:200px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); box-shadow:var(--shadow-xl); padding:0.5rem; z-index:100;">
                    <div style="padding:0.5rem; border-bottom:1px solid var(--border-color); font-size:0.75rem;">
                      <div style="font-weight:800;">${user.firstName || 'User'} ${user.lastName || ''}</div>
                      <div style="color:var(--text-muted); text-overflow:ellipsis; overflow:hidden;">${user.email || ''}</div>
                    </div>
                    <a href="/account.html" style="display:block; padding:0.5rem; font-size:0.8rem; font-weight:600;">My Account</a>
                    <a href="/account.html?tab=orders" style="display:block; padding:0.5rem; font-size:0.8rem; font-weight:600;">My Orders</a>
                    ${user.role === 'ADMIN' ? `<a href="/admin.html" style="display:block; padding:0.5rem; font-size:0.8rem; font-weight:800; color:var(--accent-amber);">Admin Dashboard</a>` : ''}
                    <button onclick="KGC_STORE.logout()" style="width:100%; text-align:left; padding:0.5rem; font-size:0.8rem; font-weight:700; color:var(--accent-rose); border-top:1px solid var(--border-color); margin-top:0.25rem;">Log Out</button>
                  </div>
                </div>
              ` : `
                <a href="/login.html" style="font-size:0.85rem; font-weight:700; padding:0.5rem 1rem;">Log In</a>
                <a href="/signup.html" class="btn-primary" style="padding:0.5rem 1.25rem; font-size:0.8rem;">Sign Up</a>
              `}

            </div>
          </div>
        </div>
      </header>
    `;

    const navContainer = document.getElementById('navbar-container');
    if (navContainer) navContainer.innerHTML = navHTML;
  }

  function renderFooter() {
    const footerHTML = `
      <footer style="background:#0f172a; color:#94a3b8; padding: 4rem 0 2rem; border-top: 1px solid #1e293b; margin-top: auto;">
        <div class="container">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2.5rem; padding-bottom: 3rem; border-bottom: 1px solid #1e293b;">
            
            <div>
              <div style="font-size: 1.5rem; font-weight: 900; color: #818cf8; margin-bottom: 1rem;">
                🛒 KGC CART
              </div>
              <p style="font-size: 0.85rem; line-height: 1.6; max-width: 300px;">
                High-performance e-commerce storefront powered by Pure Vanilla HTML, CSS, JavaScript, and Firebase Web SDK.
              </p>
            </div>

            <div>
              <h4 style="color:white; font-size: 0.9rem; font-weight: 800; margin-bottom: 1rem;">Shop Categories</h4>
              <ul style="list-style:none; font-size:0.85rem;">
                <li style="margin-bottom:0.4rem;"><a href="/shop.html?category=electronics">Electronics</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/shop.html?category=clothing">Clothing & Apparel</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/shop.html?category=home-garden">Home & Garden</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/shop.html?category=sports">Sports & Fitness</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/shop.html?category=beauty">Beauty & Grooming</a></li>
              </ul>
            </div>

            <div>
              <h4 style="color:white; font-size: 0.9rem; font-weight: 800; margin-bottom: 1rem;">Customer Care</h4>
              <ul style="list-style:none; font-size:0.85rem;">
                <li style="margin-bottom:0.4rem;"><a href="/account.html?tab=orders">Track Orders</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/account.html?tab=wishlist">My Wishlist</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/shop.html">Return Policy</a></li>
                <li style="margin-bottom:0.4rem;"><a href="/shop.html">Help & FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 style="color:white; font-size: 0.9rem; font-weight: 800; margin-bottom: 1rem;">Architecture</h4>
              <ul style="list-style:none; font-size:0.85rem;">
                <li style="margin-bottom:0.4rem;">🟢 Pure HTML5 & CSS3</li>
                <li style="margin-bottom:0.4rem;">🟢 Pure Vanilla JS (ES6)</li>
                <li style="margin-bottom:0.4rem;">🟢 Firebase Firestore DB</li>
                <li style="margin-bottom:0.4rem;">🟢 Zero node_modules</li>
              </ul>
            </div>

          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; font-size: 0.75rem; color: #64748b; margin-top: 1.5rem;">
            <div>© ${new Date().getFullYear()} KGC CART Inc. Built with Pure Vanilla HTML, CSS, JavaScript & Firebase Web SDK.</div>
          </div>
        </div>
      </footer>
    `;

    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) footerContainer.innerHTML = footerHTML;
  }

  function renderCartDrawer() {
    const items = KGC_STORE.getCart();
    const { subtotal, tax, shipping, total, itemCount } = KGC_STORE.calculateTotals();

    const drawerHTML = `
      <div id="cart-drawer-overlay" class="cart-drawer-overlay" onclick="KGC_UI.toggleCartDrawer()"></div>
      <div id="cart-drawer" class="cart-drawer">
        
        <div class="cart-header">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span style="font-size:1.2rem;">🛒</span>
            <div>
              <h3 style="font-size:1rem; font-weight:800;">Your Cart</h3>
              <div style="font-size:0.75rem; color:var(--text-muted);">${itemCount} items</div>
            </div>
          </div>
          <button onclick="KGC_UI.toggleCartDrawer()" style="font-size:1.25rem;">&times;</button>
        </div>

        <div class="cart-body">
          ${items.length === 0 ? `
            <div style="text-align:center; padding: 3rem 1rem; color: var(--text-muted);">
              <div style="font-size:3rem; margin-bottom:1rem;">🛒</div>
              <h4 style="font-size:1rem; font-weight:800; color:var(--text-primary);">Your cart is empty</h4>
              <p style="font-size:0.8rem; margin-top:0.5rem;">Discover great items in our catalog.</p>
              <a href="/shop.html" onclick="KGC_UI.toggleCartDrawer()" class="btn-primary" style="margin-top:1.5rem; font-size:0.8rem;">Browse Products</a>
            </div>
          ` : items.map(item => `
            <div style="display:flex; gap:0.75rem; padding:0.75rem; background:var(--bg-secondary); border-radius:var(--radius-lg); align-items:center;">
              <img src="${item.imageUrl}" style="width:60px; height:60px; border-radius:var(--radius-md); object-fit:cover;" />
              <div style="flex:1;">
                <div style="font-size:0.8rem; font-weight:700; color:var(--text-primary); line-clamp:1;">${item.title}</div>
                <div style="font-size:0.8rem; font-weight:900; color:var(--brand-primary); margin-top:0.2rem;">₹${item.price.toLocaleString('en-IN')}</div>
                <div style="display:flex; align-items:center; gap:0.5rem; margin-top:0.4rem;">
                  <button onclick="KGC_STORE.updateQuantity('${item.id}', ${item.quantity - 1})" style="padding:0.1rem 0.4rem; background:var(--bg-card); border:1px solid var(--border-color); border-radius:4px; font-weight:700;">-</button>
                  <span style="font-size:0.75rem; font-weight:800;">${item.quantity}</span>
                  <button onclick="KGC_STORE.updateQuantity('${item.id}', ${item.quantity + 1})" style="padding:0.1rem 0.4rem; background:var(--bg-card); border:1px solid var(--border-color); border-radius:4px; font-weight:700;">+</button>
                </div>
              </div>
              <button onclick="KGC_STORE.removeFromCart('${item.id}')" style="color:var(--accent-rose); font-size:0.9rem;">🗑️</button>
            </div>
          `).join('')}
        </div>

        ${items.length > 0 ? `
          <div class="cart-footer">
            <div style="font-size:0.8rem; space-y:0.4rem;">
              <div style="display:flex; justify-content:space-between;">
                <span>Subtotal</span>
                <span style="font-weight:700;">₹${subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style="display:flex; justify-content:space-between;">
                <span>Estimated Tax (18% GST)</span>
                <span style="font-weight:700;">₹${tax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:1rem; font-weight:900; border-top:1px solid var(--border-color); pt:0.5rem; margin-top:0.5rem;">
                <span>Total</span>
                <span style="color:var(--brand-primary);">₹${total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
              </div>
            </div>
            <a href="/checkout.html" onclick="KGC_UI.toggleCartDrawer()" class="btn-primary" style="width:100%; text-align:center; justify-content:center; padding:0.9rem;">Proceed to Checkout &rarr;</a>
          </div>
        ` : ''}

      </div>
    `;

    let drawerContainer = document.getElementById('cart-drawer-container');
    if (!drawerContainer) {
      drawerContainer = document.createElement('div');
      drawerContainer.id = 'cart-drawer-container';
      document.body.appendChild(drawerContainer);
    }
    drawerContainer.innerHTML = drawerHTML;
  }

  function renderProductCard(product) {
    const prodId = product.id || product.PRODUCT_ID;
    const wishlisted = KGC_STORE.isWishlisted(prodId);
    const price = product.price || product.PRICE;
    const origPrice = product.originalPrice || product.ORIGINAL_PRICE;

    return `
      <div class="product-card">
        <a href="/product-detail.html?id=${product.slug || prodId}" class="product-thumb">
          <img src="${product.imageUrl || product.IMAGE_URL}" alt="${product.title || product.TITLE}" loading="lazy" />
          ${product.isNew ? '<span class="badge-new">New</span>' : ''}
          <button onclick="event.preventDefault(); KGC_STORE.toggleWishlist('${prodId}'); KGC_UI.refresh();" class="badge-wish ${wishlisted ? 'active' : ''}">
            ❤️
          </button>
        </a>
        <div class="product-info">
          <div>
            <div class="product-cat">${product.categoryName || 'General'}</div>
            <a href="/product-detail.html?id=${product.slug || prodId}">
              <h3 class="product-title">${product.title || product.TITLE}</h3>
            </a>
          </div>
          <div class="product-bottom">
            <div style="display:flex; align-items:baseline; gap:0.25rem;">
              <span class="product-price">₹${price.toLocaleString('en-IN')}</span>
              ${origPrice ? `<span class="product-original-price">₹${origPrice.toLocaleString('en-IN')}</span>` : ''}
            </div>
            <div class="btn-actions-row">
              <button onclick="KGC_STORE.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')}, 1); KGC_UI.refresh();" class="btn-sm-cart">
                🛒 Add
              </button>
              <button onclick="KGC_STORE.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')}, 1); window.location.href='/checkout.html';" class="btn-sm-buy">
                ⚡ Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function toggleCartDrawer() {
    renderCartDrawer();
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (overlay && drawer) {
      overlay.classList.toggle('active');
      drawer.classList.toggle('active');
    }
  }

  function toggleUserMenu() {
    const menu = document.getElementById('user-dropdown-menu');
    if (menu) {
      menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    const input = document.getElementById('global-search-input');
    if (input && input.value.trim()) {
      window.location.href = `/shop.html?search=${encodeURIComponent(input.value.trim())}`;
    }
  }

  function refreshNavbar() {
    renderNavbar();
  }

  function refresh() {
    renderNavbar();
    renderCartDrawer();
  }

  KGC_STORE.subscribe(refresh);

  return {
    renderNavbar,
    renderFooter,
    renderCartDrawer,
    renderProductCard,
    toggleCartDrawer,
    toggleUserMenu,
    handleSearch,
    refreshNavbar,
    refresh
  };
})();
