(function (global) {
  var CART_KEY = 'cart';
  var ORDERS_KEY = 'orders';
  var SELECTED_PRODUCT_KEY = 'selectedProduct';

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getCart() {
    var cart = readJSON(CART_KEY, []);
    return Array.isArray(cart) ? cart : [];
  }

  function updateCartCount() {
    var badge = document.getElementById('cart-count');
    if (!badge) return;
    var cart = getCart();
    var totalQty = cart.reduce(function (sum, item) {
      var qty = parseInt(item.qty, 10);
      return sum + (isNaN(qty) || qty < 0 ? 0 : qty);
    }, 0);
    badge.textContent = String(totalQty);
  }

  function saveCart(cart) {
    var validCart = Array.isArray(cart) ? cart : [];
    writeJSON(CART_KEY, validCart);
    updateCartCount();
  }

  function addToCart(product, qtyToAdd) {
    if (!product || !product.id) return;
    var qty = parseInt(qtyToAdd, 10);
    if (isNaN(qty) || qty < 1) qty = 1;

    var cart = getCart();
    var id = String(product.id);
    var price = Number(product.price) || 0;
    var existing = cart.find(function (item) {
      return String(item.id) === id;
    });

    if (existing) {
      existing.qty = (parseInt(existing.qty, 10) || 0) + qty;
    } else {
      cart.push({
        id: id,
        name: product.name || '',
        price: price,
        image: product.image || '',
        qty: qty
      });
    }

    saveCart(cart);
  }

  function getOrders() {
    var orders = readJSON(ORDERS_KEY, []);
    return Array.isArray(orders) ? orders : [];
  }

  function saveOrders(orders) {
    var validOrders = Array.isArray(orders) ? orders : [];
    writeJSON(ORDERS_KEY, validOrders);
  }

  function addOrder(order) {
    var orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
  }

  function getSelectedProduct() {
    return readJSON(SELECTED_PRODUCT_KEY, null);
  }

  function saveSelectedProduct(product) {
    if (!product) return;
    writeJSON(SELECTED_PRODUCT_KEY, product);
  }

  function formatPrice(amount) {
    var num = Number(amount) || 0;
    return num.toLocaleString('fa-IR') + ' تومان';
  }

  global.getCart = getCart;
  global.saveCart = saveCart;
  global.addToCart = addToCart;
  global.updateCartCount = updateCartCount;
  global.getOrders = getOrders;
  global.saveOrders = saveOrders;
  global.addOrder = addOrder;
  global.getSelectedProduct = getSelectedProduct;
  global.saveSelectedProduct = saveSelectedProduct;
  global.formatPrice = formatPrice;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateCartCount);
  } else {
    updateCartCount();
  }
})(window);
