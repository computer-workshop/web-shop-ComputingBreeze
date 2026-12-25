(function () {
  function extractProductFromCard(card) {
    var img = card.querySelector('img');
    var heading = card.querySelector('h3');
    var name = card.dataset.name || (heading ? heading.textContent.trim() : '');
    var price = Number(card.dataset.price) || 0;
    return {
      id: String(card.dataset.id || ''),
      name: name,
      price: price,
      image: img ? img.getAttribute('src') : ''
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProducts);
  } else {
    initProducts();
  }
})();
