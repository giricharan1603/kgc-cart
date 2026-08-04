/* ====================================================================
   KGC CART — Vanilla State Store & Toast System
   ==================================================================== */

const KGC_STORE = (function() {
  const CART_KEY = 'kgc_cart_items';
  const WISH_KEY = 'kgc_wishlist_items';

  let listeners = [];

  function subscribe(fn) {
    listeners.push(fn);
    return () => {
      listeners = listeners.filter(l => l !== fn);
    };
  }

  function notify() {
    listeners.forEach(fn => fn());
  }

  // --- CART STATE ---
  function getCart() {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    notify();
  }

  function addToCart(product, quantity = 1) {
    const items = getCart();
    const prodId = product.id || product.PRODUCT_ID;
    const existingIndex = items.findIndex(i => i.id === prodId);

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        id: prodId,
        title: product.title || product.TITLE,
        price: parseFloat(product.price || product.PRICE),
        originalPrice: product.originalPrice || product.ORIGINAL_PRICE,
        imageUrl: product.imageUrl || product.IMAGE_URL,
        stock: product.stock || product.STOCK || 50,
        quantity: quantity
      });
    }

    saveCart(items);
    toast(`Added "${product.title || product.TITLE}" to cart!`, 'success');
  }

  function updateQuantity(productId, quantity) {
    let items = getCart();
    if (quantity <= 0) {
      items = items.filter(i => i.id !== productId);
    } else {
      items = items.map(i => i.id === productId ? { ...i, quantity } : i);
    }
    saveCart(items);
  }

  function removeFromCart(productId) {
    const items = getCart().filter(i => i.id !== productId);
    saveCart(items);
  }

  function clearCart() {
    saveCart([]);
  }

  function calculateTotals(appliedPromo = null) {
    const items = getCart();
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    let discount = 0;
    if (appliedPromo) {
      const raw = (subtotal * appliedPromo.discountPercent) / 100;
      discount = appliedPromo.maxDiscount ? Math.min(raw, appliedPromo.maxDiscount) : raw;
    }

    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * 0.18;
    const shipping = subtotal > 1000 || items.length === 0 ? 0 : 99;
    const total = taxableAmount + tax + shipping;

    return {
      subtotal,
      discount,
      tax,
      shipping,
      total,
      itemCount: items.reduce((acc, i) => acc + i.quantity, 0)
    };
  }

  // --- WISHLIST STATE ---
  function getWishlist() {
    try {
      const saved = localStorage.getItem(WISH_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    let wishlist = getWishlist();
    const exists = wishlist.includes(productId);
    if (exists) {
      wishlist = wishlist.filter(id => id !== productId);
      toast('Removed from your wishlist', 'info');
    } else {
      wishlist.push(productId);
      toast('Added to your wishlist!', 'success');
    }
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    notify();
  }

  // --- USER AUTH SESSION ---
  function setSession(user) {
    if (user) {
      localStorage.setItem('kgc_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('kgc_user');
    }
    notify();
  }

  function getUser() {
    try {
      const saved = localStorage.getItem('kgc_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  function logout() {
    localStorage.removeItem('kgc_user');
    if (typeof firebase !== 'undefined' && firebase.auth) {
      firebase.auth().signOut().catch(() => {});
    }
    notify();
    window.location.href = '/login.html';
  }

  // --- TOAST NOTIFICATIONS ---
  function toast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toastEl = document.createElement('div');
    toastEl.className = `toast-msg ${type}`;
    toastEl.innerHTML = `
      <span>${message}</span>
      <button onclick="this.parentElement.remove()" style="opacity:0.7">&times;</button>
    `;
    container.appendChild(toastEl);

    setTimeout(() => {
      if (toastEl.parentElement) toastEl.remove();
    }, 4000);
  }

  return {
    subscribe,
    getCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    calculateTotals,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    setSession,
    getUser,
    logout,
    toast
  };
})();
