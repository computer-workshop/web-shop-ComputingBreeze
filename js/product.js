(function () {
  var BOOK_DETAILS = {
    '1': {
      name: 'شازده کوچولو',
      fullTitle: 'شازده کوچولو',
      author: 'آنتوان دو سنت‌اگزوپری',
      translator: 'احمد شاملو',
      category: 'رمان',
      pages: '۱۲۸ صفحه',
      format: 'رقعی',
      price: 375000,
      image: 'images/book-little-prince.webp',
      description: '«شازده کوچولو» یکی از ماندگارترین آثار ادبیات جهان است که در قالب داستانی کوتاه و شاعرانه، مفاهیم عمیقی درباره دوستی، عشق، مسئولیت‌پذیری و نگاه معصومانه به زندگی را روایت می‌کند.'
    },
    '2': {
      name: 'دیوان حافظ',
      fullTitle: 'دیوان حافظ شیرازی',
      author: 'خواجه شمس‌الدین محمد حافظ شیرازی',
      translator: '—',
      category: 'شعر',
      pages: '۴۸۰ صفحه',
      format: 'وزیری',
      price: 795000,
      image: 'images/book-hafez.webp',
      description: 'مجموعه کامل غزلیات، رباعیات و قطعات خواجه شمس‌الدین محمد حافظ شیرازی با چاپ نفیس و خوانا، همراه با مقدمه و فهرست کامل غزل‌ها.'
    },
    '3': {
      name: 'کیهان',
      fullTitle: 'کیهان (Cosmos)',
      author: 'کارل سیگن',
      translator: 'شهرام یزدان‌پناه',
      category: 'علمی',
      pages: '۴۳۲ صفحه',
      format: 'وزیری',
      price: 850000,
      image: 'images/book-cosmos.webp',
      description: '«کیهان» اثر جاودان کارل سیگن، سفری شگفت‌انگیز در تاریخ علم، نجوم، تکامل کیهانی و جایگاه انسان در جهان پهناور است که با زبانی شیوا و الهام‌بخش نوشته شده است.'
    },
    '4': {
      name: 'انسان خردمند',
      fullTitle: 'انسان خردمند: تاریخ مختصر بشر',
      author: 'یووال نوح هراری',
      translator: 'نیک گرگین',
      category: 'تاریخی',
      pages: '۵۶۰ صفحه',
      format: 'رقعی',
      price: 1300000,
      image: 'images/book-sapiens.webp',
      description: '«انسان خردمند» روایتی خواندنی و علمی از مسیر تکامل گونه انسان از هفتاد هزار سال پیش تا عصر حاضر است. یووال نوح هراری در این کتاب بررسی می‌کند که چگونه انقلاب شناختی، انقلاب کشاورزی و انقلاب علمی باعث شدند انسان خردمند جوامع پیچیده، اقتصاد، فرهنگ و فناوری مدرن را بنا کند.'
    },
    '5': {
      name: 'بوف کور',
      fullTitle: 'بوف کور',
      author: 'صادق هدایت',
      translator: '—',
      category: 'رمان',
      pages: '۱۳۶ صفحه',
      format: 'رقعی',
      price: 550000,
      image: 'images/book-blind-owl.webp',
      description: '«بوف کور» مشهورترین رمان کوتاه ادبیات معاصر ایران اثر صادق هدایت است که با فضایی رازآلود و روایتی روان‌شناختی، لایه‌های درونی ذهن و تنهایی انسان را به تصویر می‌کشد.'
    },
    '6': {
      name: 'شاهنامه فردوسی',
      fullTitle: 'شاهنامه حکیم ابوالقاسم فردوسی',
      author: 'حکیم ابوالقاسم فردوسی',
      translator: '—',
      category: 'شعر',
      pages: '۱۲۰۰ صفحه',
      format: 'رحلی',
      price: 3850000,
      image: 'images/book-shahnameh.webp',
      description: 'حماسه بزرگ و ماندگار فرهنگ و زبان فارسی در نسخه کامل و ویراسته با چاپ باکیفیت و جلد مقاوم، شامل داستان‌های اسطوره‌ای، پهلوانی و تاریخی ایران.'
    },
    '7': {
      name: 'تاریخچه زمان',
      fullTitle: 'تاریخچه زمان',
      author: 'استیون هاوکینگ',
      translator: 'محمدرضا محجوب',
      category: 'علمی',
      pages: '۲۵۶ صفحه',
      format: 'رقعی',
      price: 650000,
      image: 'images/book-brief-history-of-time.webp',
      description: 'استیون هاوکینگ در این کتاب پرفروش، مفاهیم بنیادین فیزیک نوین از جمله مه‌بانگ، سیاه‌چاله‌ها، فضا-زمان و سرنوشت کیهان را به زبانی ساده و قابل فهم برای عموم توضیح می‌دهد.'
    },
    '8': {
      name: 'تاریخ ایران باستان',
      fullTitle: 'تاریخ ایران باستان',
      author: 'حسن پیرنیا (مشیرالدوله)',
      translator: '—',
      category: 'تاریخی',
      pages: '۶۸۰ صفحه',
      format: 'وزیری',
      price: 980000,
      image: 'images/book-ancient-iran.webp',
      description: 'مروری جامع و مستند بر تمدن‌ها، فرهنگ و سلسله‌های ایران پیش از اسلام، از مادها و هخامنشیان تا اشکانیان و ساسانیان.'
    }
  };

  function getCategoryLabel(cat) {
    var map = {
      novel: 'رمان',
      poetry: 'شعر',
      science: 'علمی',
      history: 'تاریخی'
    };
    return map[cat] || cat || 'کتاب';
  }

  function initProductPage() {
    var saved = getSelectedProduct();
    var productId = saved && saved.id ? String(saved.id) : '4';
    var meta = BOOK_DETAILS[productId] || BOOK_DETAILS['4'];

    var currentProduct = {
      id: productId,
      name: (saved && saved.name) || meta.name,
      price: (saved && Number(saved.price)) || meta.price,
      image: (saved && saved.image) || meta.image,
      category: (saved && saved.categoryLabel) || meta.category || getCategoryLabel(saved && saved.category)
    };

    document.title = currentProduct.name + ' | کتاب‌فروشی نسیم';

    var breadcrumbSpans = document.querySelectorAll('.breadcrumb span');
    if (breadcrumbSpans.length > 0) {
      breadcrumbSpans[breadcrumbSpans.length - 1].textContent = currentProduct.name;
    }

    var imgEl = document.querySelector('.product-detail-image img');
    if (imgEl) {
      imgEl.src = currentProduct.image;
      imgEl.alt = 'جلد کتاب ' + currentProduct.name;
    }

    var titleEl = document.querySelector('.product-detail-info h1');
    if (titleEl) {
      titleEl.textContent = meta.fullTitle || currentProduct.name;
    }

    var authorEl = document.querySelector('.product-author');
    if (authorEl) {
      authorEl.textContent = 'نویسنده: ' + meta.author + ' | دسته‌بندی: ' + currentProduct.category;
    }

    var priceEl = document.querySelector('.product-detail-price .current-price');
    if (priceEl) {
      priceEl.textContent = formatPrice(currentProduct.price);
    }

    var descEl = document.querySelector('.product-description-section p');
    if (descEl) {
      descEl.textContent = meta.description || (saved && saved.desc) || '';
    }

    var specCells = document.querySelectorAll('.specs-table tbody td');
    if (specCells.length >= 6) {
      specCells[0].textContent = meta.author;
      specCells[1].textContent = meta.translator;
      specCells[2].textContent = currentProduct.category;
      specCells[3].textContent = meta.pages;
      specCells[4].textContent = meta.format;
      specCells[5].textContent = 'فارسی';
    }

    var addBtn = document.querySelector('.detail-add-btn');
    var qtyInput = document.getElementById('book-qty');

    if (addBtn) {
      addBtn.addEventListener('click', function (event) {
        event.preventDefault();
        var qty = qtyInput ? parseInt(qtyInput.value, 10) : 1;
        if (isNaN(qty) || qty < 1) {
          qty = 1;
          if (qtyInput) qtyInput.value = '1';
        }
        addToCart(currentProduct, qty);

        var originalText = addBtn.dataset.originalText || addBtn.textContent.trim();
        addBtn.dataset.originalText = originalText;
        addBtn.textContent = 'به سبد اضافه شد ✓';
        addBtn.classList.add('added');

        if (addBtn.dataset.feedbackTimer) {
          clearTimeout(Number(addBtn.dataset.feedbackTimer));
        }
        var timerId = setTimeout(function () {
          addBtn.textContent = originalText;
          addBtn.classList.remove('added');
        }, 1400);
        addBtn.dataset.feedbackTimer = String(timerId);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProductPage);
  } else {
    initProductPage();
  }
})();
