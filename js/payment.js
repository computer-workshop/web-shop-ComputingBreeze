(function () {
  function renderPaymentSummary() {
    var cart = getCart();
    var countEl = document.getElementById('payment-count');
    var subtotalEl = document.getElementById('payment-subtotal');
    var totalEl = document.getElementById('payment-total');
    var errorEl = document.getElementById('payment-error');

    var totalQty = 0;
    var totalAmount = 0;

    cart.forEach(function (item) {
      var qty = Math.max(1, parseInt(item.qty, 10) || 1);
      var price = Number(item.price) || 0;
      totalQty += qty;
      totalAmount += price * qty;
    });

    if (countEl) {
      countEl.textContent = totalQty.toLocaleString('fa-IR') + ' جلد';
    }
    if (subtotalEl) {
      subtotalEl.textContent = formatPrice(totalAmount);
    }
    if (totalEl) {
      totalEl.textContent = formatPrice(totalAmount);
    }

    if (errorEl && cart.length === 0) {
      errorEl.textContent = 'سبد خرید شما خالی است. لطفاً ابتدا کتابی به سبد خرید اضافه کنید.';
      errorEl.classList.remove('hidden');
    }
  }

  function initPayment() {
    renderPaymentSummary();

    var form = document.getElementById('payment-form');
    var errorEl = document.getElementById('payment-error');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var cart = getCart();
      if (cart.length === 0) {
        if (errorEl) {
          errorEl.textContent = 'امکان ثبت سفارش با سبد خرید خالی وجود ندارد.';
          errorEl.classList.remove('hidden');
        }
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var total = 0;
      var orderItems = cart.map(function (item) {
        var qty = Math.max(1, parseInt(item.qty, 10) || 1);
        var price = Number(item.price) || 0;
        total += price * qty;
        return {
          name: item.name,
          qty: qty,
          price: price
        };
      });

      var order = {
        id: 'NS-' + String(Date.now()).slice(-6),
        date: new Date().toLocaleDateString('fa-IR'),
        items: orderItems,
        total: total
      };

      addOrder(order);
      saveCart([]);
      window.location.href = 'success.html';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPayment);
  } else {
    initPayment();
  }
})();
