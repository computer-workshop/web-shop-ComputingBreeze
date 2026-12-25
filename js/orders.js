(function () {
  function renderOrders() {
    var ordersListEl = document.getElementById('orders-list');
    var ordersEmptyEl = document.getElementById('orders-empty');
    if (!ordersListEl || !ordersEmptyEl) return;

    var orders = getOrders();
    ordersListEl.innerHTML = '';

    if (orders.length === 0) {
      ordersEmptyEl.classList.add('show');
      ordersListEl.classList.add('hidden');
      return;
    }

    ordersEmptyEl.classList.remove('show');
    ordersListEl.classList.remove('hidden');

    orders.forEach(function (order) {
      var card = document.createElement('article');
      card.className = 'order-card';

      var header = document.createElement('div');
      header.className = 'order-header';

      var metaDiv = document.createElement('div');

      var idSpan = document.createElement('span');
      idSpan.className = 'order-id';
      idSpan.textContent = 'شماره سفارش: ' + (order.id || '—');

      var dateSpan = document.createElement('span');
      dateSpan.className = 'order-date';
      dateSpan.textContent = 'تاریخ ثبت: ' + (order.date || '—');

      metaDiv.appendChild(idSpan);
      metaDiv.appendChild(dateSpan);

      var statusSpan = document.createElement('span');
      statusSpan.className = 'order-status status-processing';
      statusSpan.textContent = 'ثبت‌شده';

      header.appendChild(metaDiv);
      header.appendChild(statusSpan);

      var itemsList = document.createElement('ul');
      itemsList.className = 'order-items';

      var items = Array.isArray(order.items) ? order.items : [];
      items.forEach(function (item) {
        var li = document.createElement('li');
        var qty = Math.max(1, parseInt(item.qty, 10) || 1);

        var nameSpan = document.createElement('span');
        nameSpan.textContent = item.name + ' (' + qty.toLocaleString('fa-IR') + ' عدد)';
        li.appendChild(nameSpan);

        if (item.price !== undefined && item.price !== null) {
          var linePriceSpan = document.createElement('span');
          linePriceSpan.textContent = formatPrice(Number(item.price) * qty);
          li.appendChild(linePriceSpan);
        }

        itemsList.appendChild(li);
      });

      var footer = document.createElement('div');
      footer.className = 'order-footer';

      var totalLabel = document.createElement('span');
      totalLabel.textContent = 'مبلغ کل سفارش';

      var totalValue = document.createElement('strong');
      totalValue.className = 'order-total';
      totalValue.textContent = formatPrice(order.total || 0);

      footer.appendChild(totalLabel);
      footer.appendChild(totalValue);

      card.appendChild(header);
      card.appendChild(itemsList);
      card.appendChild(footer);

      ordersListEl.appendChild(card);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderOrders);
  } else {
    renderOrders();
  }
})();
