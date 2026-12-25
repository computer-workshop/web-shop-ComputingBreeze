(function () {
  function normalizeText(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک');
  }

  function initSearchAndFilter() {
    var searchInput = document.getElementById('search');
    var filterButtons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('#products-list .product-card');
    var emptyState = document.getElementById('search-empty');

    if (!searchInput || cards.length === 0) return;

    var activeCategory = 'all';

    function applyFilters() {
      var query = normalizeText(searchInput.value);
      var visibleCount = 0;

      cards.forEach(function (card) {
        var name = normalizeText(card.dataset.name);
        var category = card.dataset.category || '';
        var matchesSearch = query === '' || name.indexOf(query) !== -1;
        var matchesCategory = activeCategory === 'all' || category === activeCategory;
        var shouldShow = matchesSearch && matchesCategory;

        card.classList.toggle('hidden', !shouldShow);
        if (shouldShow) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.classList.toggle('hidden', visibleCount > 0);
      }
    }

    searchInput.addEventListener('input', applyFilters);

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        filterButtons.forEach(function (btn) {
          btn.classList.remove('active');
        });
        button.classList.add('active');
        activeCategory = button.dataset.category || 'all';
        applyFilters();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearchAndFilter);
  } else {
    initSearchAndFilter();
  }
})();
