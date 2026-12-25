(function () {
  function extractProductFromCard(card) {
    var img = card.querySelector('img');
    var heading = card.querySelector('h3');
    var descEl = card.querySelector('.product-desc');
    var badgeEl = card.querySelector('.category-badge');
    var oldPriceEl = card.querySelector('.old-price');
    var discountEl = card.querySelector('.discount-badge');

    var name = card.dataset.name || (heading ? heading.textContent.trim() : '');
    var price = Number(card.dataset.price) || 0;

    return {
      id: String(card.dataset.id || ''),
      name: name,
      category: card.dataset.category || '',
      categoryLabel: badgeEl ? badgeEl.textContent.trim() : '',
      price: price,
      oldPriceText: oldPriceEl ? oldPriceEl.textContent.trim() : '',
      discountText: discountEl ? discountEl.textContent.trim() : '',
      desc: descEl ? descEl.textContent.trim() : '',
      image: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : name
    };
  }

  function showAddedFeedback(button) {
    if (button.dataset.feedbackTimer) {
      clearTimeout(Number(button.dataset.feedbackTimer));
    }
    var originalText = button.dataset.originalText || button.textContent.trim();
    button.dataset.originalText = originalText;
    button.textContent = 'اضافه شد ✓';
    button.classList.add('added');

    var timerId = setTimeout(function () {
      button.textContent = originalText;
      button.classList.remove('added');
    }, 1200);
    button.dataset.feedbackTimer = String(timerId);
  }

  function initProducts() {
    var buttons = document.querySelectorAll('.product-card .add-to-cart');
    buttons.forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        var card = button.closest('.product-card');
        if (!card) return;
        var product = extractProductFromCard(card);
        if (!product.id) return;
        addToCart(product, 1);
        showAddedFeedback(button);
      });
    });

    var detailLinks = document.querySelectorAll('.product-card .product-card-link');
    detailLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var card = link.closest('.product-card');
        if (!card) return;
        var product = extractProductFromCard(card);
        if (product.id) {
          saveSelectedProduct(product);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProducts);
  } else {
    initProducts();
  }
})();
