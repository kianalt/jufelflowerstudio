export type Lang = "fa" | "en";

export interface AdvantageCopy {
  title: string;
  text: string;
}

export interface FaqCopy {
  q: string;
  a: string;
}

export interface Dictionary {
  navHome: string;
  navShop: string;
  navAbout: string;
  navFaq: string;
  navContact: string;
  shopBouquet: string;
  shopBox: string;
  shopGlass: string;
  shopAll: string;
  m1: string;
  m2: string;
  heroEyebrow: string;
  heroT1: string;
  heroAccent: string;
  heroT2: string;
  heroPara: string;
  heroBtn: string;
  heroStory: string;
  videoCaption: string;
  chip: string;
  shopHeading: string;
  prodHeading: string;
  viewAll: string;
  advHeading: string;
  adv: AdvantageCopy[];
  aboutImgPh: string;
  aboutEyebrow: string;
  aboutH2a: string;
  aboutH2accent: string;
  aboutPara1: string;
  aboutPara2: string;
  aboutBtn: string;
  faqHeading: string;
  faq: FaqCopy[];
  eventHeading: string;
  eventSub: string;
  events: string[];
  eventPh: string[];
  prod: string[];
  prodPrice: string[];
  contactHeading: string;
  phName: string;
  phPhone: string;
  phMsg: string;
  sendBtn: string;
  addrLabel: string;
  addrVal: string;
  phoneLabel: string;
  phoneVal: string;
  insta: string;
  whatsapp: string;
  bale: string;
  contactPhotoPh: string;
  catPh: string[];
  prodPh: string;
  shopPageHeading: string;
  shopPageSub: string;
  aboutPageHeading: string;
  sentMsg: string;
  detailSizeLabel: string;
  detailSizeSmall: string;
  detailSizeMedium: string;
  detailSizeLarge: string;
  detailAddToCart: string;
  detailAddedToCart: string;
  detailAddToWishlist: string;
  detailAddedToWishlist: string;
  detailRemovedFromWishlist: string;
  detailDeliveryNote: string;
  detailIncludesTitle: string;
  detailIncludesFallback: string;
  detailCareTitle: string;
  detailCareBody: string;
  detailShippingTitle: string;
  detailShippingBody: string;
  detailRelatedHeading: string;
  detailCurrency: string;
  detailPriceLabel: string;
}

export const dictionaries: Record<Lang, Dictionary> = {
  fa: {
    navHome: "خانه",
    navShop: "فروشگاه",
    navAbout: "درباره ما",
    navFaq: "سوالات",
    navContact: "تماس",
    shopBouquet: "دسته‌گل",
    shopBox: "باکس گل",
    shopGlass: "گلدان شیشه‌ای",
    shopAll: "همه",
    m1: "سفارش خود را ۲۴ ساعت قبل ثبت کنید",
    m2: "کالکشن جدید ما را ببینید",
    heroEyebrow: "هر روز دست‌ساز",
    heroT1: "آرزوها را ",
    heroAccent: "با گل",
    heroT2: "بیان کنید",
    heroPara:
      "جان‌گرفتن هر دسته‌گل را در استودیوی ما تماشا کنید — شاخه‌های فصلی که سحرگاه دست‌چین و تنها برای شما آراسته می‌شوند.",
    heroBtn: "خرید کنید",
    heroStory: "داستان ما",
    videoCaption: "گل‌آرایی ژوفل",
    chip: "ترکیب گل و هنر",
    shopHeading: "خرید بر اساس دسته‌بندی",
    prodHeading: "مجموعه گلدان‌های گل",
    viewAll: "مشاهده همه",
    advHeading: "مزیت‌های ما",
    adv: [
      { title: "گل تازه روزانه", text: "هر شاخه سحرگاه دست‌چین و در همان روز آراسته می‌شود." },
      { title: "دست‌ساز با عشق", text: "هر دسته‌گل با دقت توسط گل‌آرایان حرفه‌ای ساخته می‌شود." },
      { title: "ارسال سریع", text: "تحویل همان‌روز در سراسر تهران، تازه و سالم به دست شما." },
      { title: "سفارش دلخواه", text: "ترکیب رنگ و گل را مطابق سلیقه و مناسبت شما می‌سازیم." },
    ],
    aboutImgPh: "عکس فروشگاه یا گل‌آرا را بکشید",
    aboutEyebrow: "داستان ما",
    aboutH2a: "گل‌های دست‌ساز، ",
    aboutH2accent: "با عشق ساخته شده",
    aboutPara1:
      "در ژوفل باور داریم هر دسته‌گل داستانی دارد. گل‌آرایان ما سحرگاه هر شاخه را دست‌چین می‌کنند و گل‌های فصلی را به آثاری بدل می‌کنند که آنچه را گاه کلمات نمی‌توانند بگویند، بیان می‌کند.",
    aboutPara2: "از محبت‌های روزمره تا بزرگ‌ترین لحظه‌های زندگی، ما اینجاییم تا آن را با گل بگویید.",
    aboutBtn: "بیشتر بدانید",
    faqHeading: "سوالات متداول",
    faq: [
      {
        q: "چگونه سفارش ثبت کنم؟",
        a: "دسته‌گل دلخواه را از فروشگاه انتخاب کنید یا با ما تماس بگیرید؛ سفارش‌ها را تا ۲۴ ساعت قبل دریافت می‌کنیم.",
      },
      {
        q: "آیا ارسال در همان روز دارید؟",
        a: "بله، برای سفارش‌های ثبت‌شده تا ظهر، تحویل همان‌روز در سراسر تهران انجام می‌شود.",
      },
      {
        q: "آیا گل‌ها تازه هستند؟",
        a: "تمام شاخه‌ها سحرگاه دست‌چین و در همان روز آراسته می‌شوند.",
      },
      {
        q: "روش‌های پرداخت چیست؟",
        a: "پرداخت آنلاین با کارت بانکی یا پرداخت نقدی هنگام تحویل.",
      },
    ],
    eventHeading: "گل‌های مراسم",
    eventSub: "گل برای هر مناسبت",
  events: [
            "عروسی",
            "کریسمس",
            "شب یلدا",
            "روز زن",
            "روز مادر",
            "هالووین"
        ],
    eventPh: [
      "عکس عروسی را بکشید",
      "عکس تولد را بکشید",
      "عکس سالگرد را بکشید",
      "عکس تسلیت را بکشید",
      "عکس جشن را بکشید",
      "عکس دسته‌گل را بکشید",
    ],
   prod: [
            "باکس دایانا",
            "باکس قناری",
            "گلدان ملکه",
            "باکس دلبر"
        ],
        prodPrice: [
            "۷٬۵۵۰٬۰۰۰ تومان",
            "۴٬۹۰۰٬۰۰۰ تومان",
            "۱۵٬۰۰۰٬۰۰۰ تومان",
            "۷٬۹۰۰٬۰۰۰ تومان"
        ], contactHeading: "تماس با ما",
    phName: "نام شما",
    phPhone: "شماره تماس",
    phMsg: "پیام شما",
    sendBtn: "ارسال پیام",
    addrLabel: "آدرس",
    addrVal: "تهران، خیابان پاسداران",
    phoneLabel: "تماس",
    phoneVal: "۰۲۱ ۱۲۳ ۴۵۶۷",
    insta: "اینستاگرام",
    whatsapp: "واتساپ",
    bale: "بله",
    contactPhotoPh: "یک عکس بکشید",
    catPh: ["عکس دسته‌گل را بکشید", "عکس باکس گل را بکشید", "عکس گلدان شیشه‌ای را بکشید"],
    prodPh: "عکس محصول را بکشید",
    shopPageHeading: "فروشگاه",
    shopPageSub: "دسته‌بندی مورد نظر خود را انتخاب کنید",
    aboutPageHeading: "داستان ژوفل",
    sentMsg: "پیام شما ارسال شد.",
    detailSizeLabel: "اندازه",
    detailSizeSmall: "کوچک",
    detailSizeMedium: "متوسط",
    detailSizeLarge: "بزرگ",
    detailAddToCart: "افزودن به سبد",
    detailAddedToCart: "به سبد خرید اضافه شد",
    detailAddToWishlist: "افزودن به علاقه‌مندی‌ها",
    detailAddedToWishlist: "به علاقه‌مندی‌ها اضافه شد",
    detailRemovedFromWishlist: "از علاقه‌مندی‌ها حذف شد",
    detailDeliveryNote: "ارسال همان‌روز در تهران برای سفارش‌های تا ظهر",
    detailIncludesTitle: "شامل چه چیزی می‌شود؟",
    detailIncludesFallback: "توضیحات این محصول به‌زودی تکمیل می‌شود.",
    detailCareTitle: "نگهداری و ماندگاری",
    detailCareBody:
      "ساقه‌ها را هر دو روز یک‌بار کوتاه کنید، آب گلدان را تازه نگه دارید و از نور مستقیم آفتاب دور نگه دارید.",
    detailShippingTitle: "ارسال و بازگشت کالا",
    detailShippingBody:
      "ارسال همان‌روز در تهران برای سفارش‌های ثبت‌شده تا ظهر؛ در صورت آسیب‌دیدگی، دسته‌گل تا ۲۴ ساعت جایگزین می‌شود.",
    detailRelatedHeading: "شاید این‌ها را هم بپسندید",
    detailCurrency: "تومان",
    detailPriceLabel: "قیمت",
  },
  en: {
    navHome: "Home",
    navShop: "Shop",
    navAbout: "About",
    navFaq: "FAQ",
    navContact: "Contact",
    shopBouquet: "Bouquets",
    shopBox: "Flower Box",
    shopGlass: "Glass Vase",
    shopAll: "All",
    m1: "Place your order 24 hours in advance",
    m2: "See our new collection",
    heroEyebrow: "Handmade every day",
    heroT1: "Express your ",
    heroAccent: "wishes",
    heroT2: "with flowers",
    heroPara:
      "Watch every bouquet come to life in our studio — seasonal stems hand-picked at dawn and arranged just for you.",
    heroBtn: "Shop now",
    heroStory: "Our story",
    videoCaption: "Jufel Floristry",
    chip: "Where flowers meet art",
    shopHeading: "Shop by category",
    prodHeading: "Floral Vase Collection",
    viewAll: "View all",
    advHeading: "Our Advantages",
    adv: [
      { title: "Fresh flowers daily", text: "Every stem is hand-picked at dawn and arranged the same day." },
      { title: "Handmade with love", text: "Each bouquet is crafted with care by professional florists." },
      { title: "Fast delivery", text: "Same-day delivery across Tehran, fresh and intact to your door." },
      { title: "Custom orders", text: "We arrange colors and blooms to match your taste and occasion." },
    ],
    aboutImgPh: "Drop a photo of the shop or florist",
    aboutEyebrow: "Our Story",
    aboutH2a: "Handmade flowers, ",
    aboutH2accent: "made with love",
    aboutPara1:
      "At Jufel we believe every bouquet tells a story. Our florists hand-pick each stem at dawn and turn seasonal blooms into pieces that say what words sometimes cannot.",
    aboutPara2: "From everyday gestures to life's biggest moments, we are here so you can say it with flowers.",
    aboutBtn: "Learn more",
    faqHeading: "Frequently Asked Questions",
    faq: [
      {
        q: "How do I place an order?",
        a: "Choose your bouquet from the shop or contact us; we accept orders up to 24 hours in advance.",
      },
      {
        q: "Do you offer same-day delivery?",
        a: "Yes, for orders placed before noon we deliver the same day across Tehran.",
      },
      { q: "Are the flowers fresh?", a: "All stems are hand-picked at dawn and arranged the same day." },
      { q: "What payment methods do you accept?", a: "Online payment by bank card or cash on delivery." },
    ],
    eventHeading: "Event Flowers",
    eventSub: "Flowers for every occasion",
    events: ["Wedding", "Birthday", "Anniversary", "Condolences", "Celebrations", "Just because"],
    eventPh: [
      "Drop a wedding photo",
      "Drop a birthday photo",
      "Drop an anniversary photo",
      "Drop a condolence photo",
      "Drop a celebration photo",
      "Drop a bouquet photo",
    ],
    prod: ["Pastel Pink", "With Love", "Sweet Lavender", "Gratitude"],
    prodPrice: ["1,550,000 Toman", "2,000,000 Toman", "3,000,000 Toman", "3,000,000 Toman"],
    contactHeading: "Contact Us",
    phName: "Your name",
    phPhone: "Phone number",
    phMsg: "Your message",
    sendBtn: "Send message",
    addrLabel: "Address",
    addrVal: "Tehran, Pasdaran St.",
    phoneLabel: "Phone",
    phoneVal: "021 123 4567",
    insta: "Instagram",
    whatsapp: "WhatsApp",
    bale: "Bale",
    contactPhotoPh: "Drop a photo",
    catPh: ["Drop a bouquet photo", "Drop a flower box photo", "Drop a glass vase photo"],
    prodPh: "Drop a product photo",
    shopPageHeading: "Shop",
    shopPageSub: "Choose the category you're looking for",
    aboutPageHeading: "The Jufel Story",
    sentMsg: "Your message has been sent.",
    detailSizeLabel: "Size",
    detailSizeSmall: "Small",
    detailSizeMedium: "Medium",
    detailSizeLarge: "Large",
    detailAddToCart: "Add to cart",
    detailAddedToCart: "Added to cart",
    detailAddToWishlist: "Add to wishlist",
    detailAddedToWishlist: "Added to wishlist",
    detailRemovedFromWishlist: "Removed from wishlist",
    detailDeliveryNote: "Same-day delivery in Tehran for orders placed before noon",
    detailIncludesTitle: "What's included?",
    detailIncludesFallback: "Full details for this product are coming soon.",
    detailCareTitle: "Care & freshness",
    detailCareBody:
      "Trim the stems every two days, keep the vase water fresh, and keep it away from direct sunlight.",
    detailShippingTitle: "Shipping & returns",
    detailShippingBody:
      "Same-day delivery in Tehran for orders placed before noon; if damaged, the bouquet is replaced within 24 hours.",
    detailRelatedHeading: "You may also like",
    detailCurrency: "Toman",
    detailPriceLabel: "Price",
  },
};
