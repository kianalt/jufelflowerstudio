import type { CategoryId } from "./catalog";

export type Photo = {
  id: string;
  src: string;
  /** Extra angles shown as thumbnails on the product page, in addition to `src`. */
  gallery?: string[];
  category: CategoryId;
  name: string;
  /** Short line shown above the product name on the detail page. */
  tagline?: string;
  description?: string;
  price?: string;
};

export const photos: Photo[] = [
  // ── Bouquet ─────────────────────────────────────────────────
  {
    id: "bouquet-1",
    src: "/portfolio/bouquet/1.jpeg",
    category: "bouquet",
    name: "دسته گل بهاری",
    description: "",
    price: "۱٬۹۵۰٬۰۰۰ تومان",
  },
  {
    id: "bouquet-2",
    src: "/portfolio/bouquet/1.jpeg",
    category: "bouquet",
    name: "دسته گل رز",
    description: "",
    price: "۲٬۱۵۰٬۰۰۰ تومان",
  },

  // ── Box ─────────────────────────────────────────────────────
  {
    id: "box-1",
    src: "/portfolio/box/1.png",
    category: "box",
    name: "باکس گل ۱",
    description: "",
    price: "۲٬۸۵۰٬۰۰۰ تومان",
  },
  {
    id: "box-2",
    src: "/portfolio/box/2.png",
    category: "box",
    name: "باکس گل ۲",
    description: "",
    price: "۳٬۱۰۰٬۰۰۰ تومان",
  },
  {
    id: "box-3",
    src: "/portfolio/box/3.png",
    category: "box",
    name: "باکس گل ۳",
    description: "",
    price: "۳٬۴۰۰٬۰۰۰ تومان",
  },
  {
    id: "box-4",
    src: "/portfolio/box/4.png",
    category: "box",
    name: "باکس گل ۴",
    description: "",
    price: "۲٬۹۵۰٬۰۰۰ تومان",
  },
  {
    id: "box-5",
    src: "/portfolio/box/5.png",
    category: "box",
    name: "باکس گل ۵",
    description: "",
    price: "۳٬۶۰۰٬۰۰۰ تومان",
  },
  {
    id: "box-6",
    src: "/portfolio/box/6.png",
    category: "box",
    name: "باکس گل ۶",
    description: "",
    price: "۴٬۲۰۰٬۰۰۰ تومان",
  },
  {
    id: "box-7",
    src: "/portfolio/box/7.png",
    category: "box",
    name: "باکس گل ۷",
    description: "",
    price: "۳٬۳۰۰٬۰۰۰ تومان",
  },
  {
    id: "box-8",
    src: "/portfolio/box/8.png",
    category: "box",
    name: "باکس گل ۸",
    description: "",
    price: "۲٬۷۰۰٬۰۰۰ تومان",
  },
  {
    id: "box-9",
    src: "/portfolio/box/9.png",
    category: "box",
    name: "باکس گل ۹",
    description: "",
    price: "۳٬۹۰۰٬۰۰۰ تومان",
  },

  // ── Glass ────────────────────────────────────────────────────
  {
    id: "glass-1",
    src: "/portfolio/glass/1.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۱",
    description: "",
    price: "۱٬۶۵۰٬۰۰۰ تومان",
  },
  {
    id: "glass-2",
    src: "/portfolio/glass/2.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۲",
    description: "",
    price: "۱٬۸۵۰٬۰۰۰ تومان",
  },
  {
    id: "glass-3",
    src: "/portfolio/glass/3.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۳",
    description: "",
    price: "۲٬۱۰۰٬۰۰۰ تومان",
  },
  {
    id: "glass-4",
    src: "/portfolio/glass/4.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۴",
    description: "",
    price: "۱٬۹۰۰٬۰۰۰ تومان",
  },
  {
    id: "glass-5",
    src: "/portfolio/glass/5.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۵",
    description: "",
    price: "۲٬۳۰۰٬۰۰۰ تومان",
  },
  {
    id: "glass-6",
    src: "/portfolio/glass/6.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۶",
    description: "",
    price: "۲٬۰۰۰٬۰۰۰ تومان",
  },
  {
    id: "glass-7",
    src: "/portfolio/glass/7.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۷",
    description: "",
    price: "۱٬۷۵۰٬۰۰۰ تومان",
  },
  {
    id: "glass-8",
    src: "/portfolio/glass/8.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۸",
    description: "",
    price: "۲٬۴۵۰٬۰۰۰ تومان",
  },
  {
    id: "glass-9",
    src: "/portfolio/glass/9.jpeg",
    category: "glass",
    name: "گلدان شیشه‌ای ۹",
    description: "",
    price: "۲٬۶۰۰٬۰۰۰ تومان",
  },
];

export const photosById: Record<string, Photo> = Object.fromEntries(
  photos.map((p) => [p.id, p])
);
