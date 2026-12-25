# کتاب‌فروشی نسیم (Nasim Bookstore)

پروژه فروشگاه اینترنتی کارگاه برنامه‌نویسی وب (HTML / CSS / JavaScript) — دانشگاه علم و صنعت ایران (IUST).

- **نام و نوع فروشگاه:** کتاب‌فروشی نسیم — فروشگاه اینترنتی کتاب
- **سازنده:** امیرحسین محیطی
- **شماره دانشجویی:** 405522121
- **مخزن گیت‌هاب:** https://github.com/computer-workshop/web-shop-ComputingBreeze

## معرفی پروژه
کتاب‌فروشی نسیم یک وب‌سایت فروشگاهی فارسی و راست‌به‌چپ (RTL) برای معرفی و خرید کتاب در دسته‌بندی‌های رمان و ادبیات، تاریخ، علم و دانش و شعر است. فاز اول این پروژه به صورت کامل با **HTML5** و **CSS3** (بدون JavaScript، بدون استایل درون‌خطی و بدون فریم‌ورک‌هایی مانند Bootstrap یا Tailwind) طراحی و پیاده‌سازی شده است.

## صفحات پروژه (فاز اول)
- `index.html`: صفحه اصلی شامل هدر چسبان (Sticky)، بخش Hero، دسته‌بندی کتاب‌ها، پیشنهاد ویژه، محصولات منتخب، مزایای فروشگاه و فوتر.
- `products.html`: لیست کامل کتاب‌ها با نوار جستجو (`#search`) و دکمه‌های دسته‌بندی (`data-category`).
- `product.html`: صفحه جزئیات کتاب شامل مشخصات، انتخاب نوع جلد و تعداد و محصولات مرتبط.
- `cart.html`: سبد خرید (`#cart-items`) شامل خلاصه سفارش (`#cart-total`)، حالت خالی (`#cart-empty`) و دکمه انتقال به پرداخت.
- `payment.html`: فرم تکمیل خرید و ثبت سفارش (`#payment-form`) با اعتبارسنجی پایه HTML5 (نام، تلفن، استان، کد پستی ۱۰ رقمی، نشانی و روش ارسال).
- `success.html`: صفحه تأیید ثبت سفارش با لینک به `orders.html` و `index.html`.
- `orders.html`: تاریخچه سفارش‌های ثبت‌شده (`#orders-list`) و حالت خالی (`#orders-empty`).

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

## نحوه اجرای محلی
1. مخزن را کلون کنید یا فایل ZIP آن را استخراج کنید:
   ```bash
   git clone https://github.com/computer-workshop/web-shop-ComputingBreeze.git
   ```
2. فایل `index.html` را مستقیماً در مرورگر باز کنید (یا با افزونه Live Server در VS Code اجرا کنید).

## خلاصه فازها
- **فاز اول (`v1.0.0` — HTML & CSS):** ساختار معنایی صفحات، طراحی واکنش‌گرا با Flexbox و CSS Grid، متغیرهای رنگ در `:root`، هدر چسبان، فونت `Vazirmatn`، دسترسی‌پذیری (`alt`، `label`، `favicon`) و آماده‌سازی شناسه‌ها و ویژگی‌های `data-*` برای فاز دوم.
- **فاز دوم (JavaScript — در آینده):** افزودن پوشه `js/` برای مدیریت سبد خرید با `localStorage`، جستجو و فیلتر زنده محصولات، کنترل تعداد و حذف کالا، ثبت سفارش در صفحه پرداخت، ذخیره تاریخچه سفارش‌ها و نمایش هوشمند `#cart-empty` و `#orders-empty`.
