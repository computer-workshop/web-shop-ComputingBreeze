# کتاب‌فروشی نسیم (Nasim Bookstore)

پروژه فروشگاه اینترنتی کارگاه برنامه‌نویسی وب (HTML / CSS / JavaScript) — دانشگاه علم و صنعت ایران (IUST).

- **نام و نوع فروشگاه:** کتاب‌فروشی نسیم — فروشگاه اینترنتی کتاب
- **سازنده:** امیرحسین محیطی
- **شماره دانشجویی:** 405522121
- **مخزن گیت‌هاب:** https://github.com/computer-workshop/web-shop-ComputingBreeze
- **نسخه آنلاین (GitHub Pages):** https://computer-workshop.github.io/web-shop-ComputingBreeze/

## معرفی پروژه
کتاب‌فروشی نسیم یک وب‌سایت فروشگاهی فارسی و راست‌به‌چپ (RTL) برای معرفی و خرید کتاب در دسته‌بندی‌های رمان، شعر، علمی و تاریخی است. این پروژه در دو فاز با **HTML5**، **CSS3** و **Vanilla JavaScript** (بدون فریم‌ورک یا کتابخانه خارجی، بدون استایل یا اسکریپت درون‌خطی، بدون `products.json` و بدون پارامترهای URL) پیاده‌سازی شده است.

## صفحات پروژه
- `index.html`: صفحه اصلی شامل هدر چسبان، منوی همبرگری واکنش‌گرا، بخش Hero، دسته‌بندی کتاب‌ها، پیشنهاد ویژه، محصولات ویژه، مزایای فروشگاه و فوتر.
- `products.html`: لیست کامل کتاب‌ها با جستجوی زنده (`#search`)، فیلتر دسته‌بندی (`data-category`) و افزودن مستقیم به سبد خرید.
- `product.html`: صفحه جزئیات کتاب با بارگذاری اطلاعات محصول انتخاب‌شده از `localStorage` (`selectedProduct`) و افزودن با تعداد دلخواه (`#book-qty`).
- `cart.html`: سبد خرید پویا (`#cart-items`) با کنترل افزایش/کاهش تعداد (حداقل ۱)، حذف کالا، محاسبه جمع کل (`#cart-total`) و نمایش حالت خالی (`#cart-empty`).
- `payment.html`: فرم تکمیل خرید و ثبت سفارش (`#payment-form`) با جلوگیری از ثبت سبد خالی، ذخیره سفارش در `localStorage`، خالی کردن سبد و انتقال به `success.html`.
- `success.html`: صفحه تأیید ثبت سفارش با لینک به `orders.html` و `index.html`.
- `orders.html`: نمایش تاریخچه سفارش‌های ثبت‌شده (`#orders-list`) از جدیدترین به قدیمی‌ترین و نمایش حالت خالی (`#orders-empty`).

## ساختار پوشه‌ها
```text
.
├── .gitignore
├── README.md
├── index.html
├── products.html
├── product.html
├── cart.html
├── payment.html
├── success.html
├── orders.html
├── css/
│   └── style.css
├── js/
│   ├── storage.js
│   ├── menu.js
│   ├── products.js
│   ├── cart.js
│   ├── product.js
│   ├── payment.js
│   ├── orders.js
│   └── search.js
└── images/
    ├── book-ancient-iran.webp
    ├── book-blind-owl.webp
    ├── book-brief-history-of-time.webp
    ├── book-cosmos.webp
    ├── book-hafez.webp
    ├── book-little-prince.webp
    ├── book-sapiens.webp
    ├── book-shahnameh.webp
    ├── cat-history.jpeg
    ├── cat-novel.jpeg
    ├── cat-poetry.jpeg
    ├── cat-science.jpeg
    ├── hero-books.jpeg
    └── logo.png
```

## نحوه اجرای محلی و مشاهده نسخه آنلاین
- **مشاهده آنلاین:** به آدرس [کتاب‌فروشی نسیم در GitHub Pages](https://computer-workshop.github.io/web-shop-ComputingBreeze/) مراجعه کنید.
- **اجرای محلی:**
  1. مخزن را کلون کنید:
     ```bash
     git clone https://github.com/computer-workshop/web-shop-ComputingBreeze.git
     ```
  2. فایل `index.html` را مستقیماً در مرورگر باز کنید (یا با افزونه Live Server در VS Code اجرا کنید).

## خلاصه فازها
- **فاز اول (`v1.0.0` — HTML & CSS):** طراحی ۷ صفحه معنایی و واکنش‌گرا با Flexbox و CSS Grid، متغیرهای `:root`، هدر چسبان، فونت `Vazirmatn` و دسترسی‌پذیری کامل.
- **فاز دوم (`v2.0.0` — Vanilla JavaScript & GitHub Pages):**
  1. `feat/menu-hamburger`: منوی همبرگری واکنش‌گرا (`#menu-toggle`، `#main-nav`، `js/menu.js`)
  2. `feat/storage-layer`: لایه ذخیره‌سازی `localStorage` و شمارنده زنده `#cart-count` در تمام صفحات (`js/storage.js`)
  3. `feat/add-to-cart`: ویژگی‌های `data-name` و `data-price` و افزودن کتاب به سبد خرید (`js/products.js`)
  4. `feat/cart-page`: رندر پویا، تغییر تعداد (حداقل ۱)، حذف کالا، جمع کل و حالت خالی سبد (`js/cart.js`)
  5. `feat/product-details`: نمایش جزئیات محصول انتخاب‌شده بدون پارامتر URL و افزودن با تعداد دلخواه (`js/product.js`)
  6. `feat/checkout-orders`: ثبت سفارش در `payment.html`، پاک‌سازی سبد، انتقال به `success.html` و نمایش تاریخچه در `orders.html` (`js/payment.js`، `js/orders.js`)
  7. `feat/search`: جستجوی زنده و فیلتر دسته‌بندی در `products.html` همراه با حالت «محصولی یافت نشد» (`js/search.js`)
  8. `docs/deploy-pages`: تکمیل مستندات، انتشار در GitHub Pages و ثبت تگ `v2.0.0`
