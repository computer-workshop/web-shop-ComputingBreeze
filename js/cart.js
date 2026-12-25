(function () {
  function renderCart() {
    var cartItemsEl = document.getElementById('cart-items');
    var cartEmptyEl = document.getElementById('cart-empty');
    var cartLayoutEl = document.querySelector('.cart-layout');
    var subtotalEl = document.getElementById('cart-subtotal');
    var totalEl = document.getElementById('cart-total');

    if (!cartItemsEl || !cartEmptyEl || !cartLayoutEl) return;

    var cart = getCart();
    cartItemsEl.innerHTML = '';

    if (cart.length === 0) {
      cartEmptyEl.classList.add('show');
      cartLayoutEl.classList.add('hidden');
      if (subtotalEl) subtotalEl.textContent = formatPrice(0);
      if (totalEl) totalEl.textContent = formatPrice(0);
      return;
    }

    cartEmptyEl.classList.remove('show');
    cartLayoutEl.classList.remove('hidden');

    var total = 0;

    cart.forEach(function (item) {
      var qty = Math.max(1, parseInt(item.qty, 10) || 1);
      var price = Number(item.price) || 0;
      total += price * qty;

      var article = document.createElement('article');
      article.className = 'cart-item';
      article.dataset.id = String(item.id);

      var img = document.createElement('img');
      img.src = item.image || 'images/logo.png';
      img.alt = 'کتاب ' + item.name;

      var infoDiv = document.createElement('div');
      infoDiv.className = 'cart-item-info';

      var title = document.createElement('h3');
      title.textContent = item.name;

      var priceEl = document.createElement('p');
      priceEl.className = 'price';
      priceEl.textContent = formatPrice(price);

      infoDiv.appendChild(title);
      infoDiv.appendChild(priceEl);

      var controls = document.createElement('div');
      controls.className = 'quantity-controls';

      var decreaseBtn = document.createElement('button');
      decreaseBtn.type = 'button';
      decreaseBtn.className = 'qty-btn qty-decrease';
      decreaseBtn.setAttribute('aria-label', 'کاهش تعداد');
      decreaseBtn.textContent = '−';
      if (qty <= 1) {
        decreaseBtn.disabled = true;
      }
      decreaseBtn.addEventListener('click', function () {
        updateItemQty(item.id, -1);
      });

      var qtySpan = document.createElement('span');
      qtySpan.className = 'qty-value';
      qtySpan.textContent = String(qty);

      var increaseBtn = document.createElement('button');
      increaseBtn.type = 'button';
      increaseBtn.className = 'qty-btn qty-increase';
      increaseBtn.setAttribute('aria-label', 'افزایش تعداد');
      increaseBtn.textContent = '+';
      increaseBtn.addEventListener('click', function () {
        updateItemQty(item.id, 1);
      });

      controls.appendChild(decreaseBtn);
      controls.appendChild(qtySpan);
      controls.appendChild(increaseBtn);

      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-btn';
      removeBtn.setAttribute('aria-label', 'حذف از سبد');
      removeBtn.textContent = 'حذف';
      removeBtn.addEventListener('click', function () {
        removeItem(item.id);
      });

      article.appendChild(img);
      article.appendChild(infoDiv);
      article.appendChild(controls);
      article.appendChild(removeBtn);

      cartItemsEl.appendChild(article);
    });

    if (subtotalEl) subtotalEl.textContent = formatPrice(total);
    if (totalEl) totalEl.textContent = formatPrice(total);
  }

  function updateItemQty(id, delta) {
    var cart = getCart();
    var target = cart.find(function (item) {
      return String(item.id) === String(id);
    });
    if (!target) return;
    var nextQty = (parseInt(target.qty, 10) || 1) + delta;
    target.qty = Math.max(1, nextQty);
    saveCart(cart);
    renderCart();
  }

  function removeItem(id) {
    var cart = getCart().filter(function (item) {
      return String(item.id) !== String(id);
    });
    saveCart(cart);
    renderCart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCart);
  } else {
    renderCart();
  }
})();
