(function () {
  function initMenu() {
    var toggleBtn = document.getElementById('menu-toggle');
    var mainNav = document.getElementById('main-nav');
    if (!toggleBtn || !mainNav) return;

    function setOpen(isOpen) {
      mainNav.classList.toggle('open', isOpen);
      toggleBtn.classList.toggle('active', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
      toggleBtn.textContent = isOpen ? '✕' : '☰';
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = !mainNav.classList.contains('open');
      setOpen(isOpen);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        setOpen(false);
      }
    });

    document.addEventListener('click', function (event) {
      var header = document.querySelector('.site-header');
      if (header && !header.contains(event.target) && mainNav.classList.contains('open')) {
        setOpen(false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenu);
  } else {
    initMenu();
  }
})();
