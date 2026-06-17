// lib/data.ts
import { ReactNode } from "react";

export const HERO_IMG = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80";
export const HERO_IMG2 = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80";
export const HERO_IMG3 = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&q=70";

export const PRODUCT_IMGS = [
  "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
  "https://images.unsplash.com/photo-1487700160041-babef9c3cb55?w=600&q=80",
  "https://images.unsplash.com/photo-1602409339188-95d178a611a0?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80",
  "https://images.unsplash.com/photo-1487700160041-babef9c3cb55?w=600&q=80",
  "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=600&q=80",
  "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=600&q=80",
];

export const CAT_IMGS = [
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80",
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&q=80",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&q=80",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=80",
];

export const LOOP_IMGS = [
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=70",
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=70",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&q=70",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=70",
  "https://images.unsplash.com/photo-1602409339188-95d178a611a0?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&q=70",
  "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=500&q=70",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&q=70",
];

export interface Product {
  id: number;
  name: string;
  price: number;
  orig: number | null;
  cat: string;
  badge: string | null;
  r: number;
  rv: number;
  img: string;
  description?: string;
  inStock?: boolean;
  tags: string[];
  isNew: boolean;
  isSale: boolean;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: "Artisan Ceramic Mug", price: 28, orig: 40, cat: "Kitchen", badge: "Sale", r: 4.8, rv: 124, img: PRODUCT_IMGS[0], description: "Hand-thrown ceramic mug glazed in warm earth tones. Dishwasher safe, holds 12oz.", inStock: true, tags: ["ceramic", "kitchen"], isNew: false, isSale: true },
  { id: 2, name: "Linen Tote Bag", price: 45, orig: null, cat: "Accessories", badge: "New", r: 4.9, rv: 89, img: PRODUCT_IMGS[1], description: "Sustainable linen tote bag, perfect for everyday errands.", inStock: true, tags: ["linen", "accessories"], isNew: true, isSale: false },
  { id: 3, name: "Wooden Desk Organiser", price: 62, orig: null, cat: "Home", badge: null, r: 4.7, rv: 203, img: PRODUCT_IMGS[2], description: "Solid walnut desk organiser with compartments.", inStock: false, tags: ["wood", "home"], isNew: false, isSale: false },
  { id: 4, name: "Botanical Candle Set", price: 38, orig: 55, cat: "Wellness", badge: "Sale", r: 5.0, rv: 67, img: PRODUCT_IMGS[3], description: "Set of 3 soy wax candles with botanical scents.", inStock: true, tags: ["candles", "wellness"], isNew: false, isSale: true },
  { id: 5, name: "Handwoven Throw Blanket", price: 89, orig: null, cat: "Home", badge: "Bestseller", r: 4.8, rv: 312, img: PRODUCT_IMGS[4], description: "Cotton-blend throw blanket, handwoven by artisans.", inStock: true, tags: ["blanket", "home"], isNew: false, isSale: false },
  { id: 6, name: "Pressed Flower Frame", price: 34, orig: null, cat: "Decor", badge: null, r: 4.6, rv: 56, img: PRODUCT_IMGS[5], description: "Real pressed flowers in a minimalist frame.", inStock: true, tags: ["frame", "decor"], isNew: false, isSale: false },
  { id: 7, name: "Olive Oil Soap Bar", price: 18, orig: null, cat: "Wellness", badge: "New", r: 4.9, rv: 178, img: PRODUCT_IMGS[6], description: "Natural olive oil soap, handmade in Italy.", inStock: true, tags: ["soap", "wellness"], isNew: true, isSale: false },
  { id: 8, name: "Rattan Wall Clock", price: 74, orig: null, cat: "Decor", badge: null, r: 4.7, rv: 94, img: PRODUCT_IMGS[7], description: "Boho-style rattan wall clock, silent mechanism.", inStock: true, tags: ["clock", "decor"], isNew: false, isSale: false },
];

export interface Category {
  name: string;
  count: number;
  img: string;
  icon: ReactNode;
  slug: string;
}

export const CATS: Category[] = [
  { name: "Kitchen", count: 42, img: CAT_IMGS[0], icon: null as any, slug: "kitchen" },
  { name: "Home Decor", count: 68, img: CAT_IMGS[1], icon: null as any, slug: "home-decor" },
  { name: "Wellness", count: 35, img: CAT_IMGS[2], icon: null as any, slug: "wellness" },
  { name: "Accessories", count: 54, img: CAT_IMGS[3], icon: null as any, slug: "accessories" },
  { name: "Stationery", count: 29, img: CAT_IMGS[4], icon: null as any, slug: "stationery" },
  { name: "Garden", count: 47, img: CAT_IMGS[5], icon: null as any, slug: "garden" },
];

export const LOGOS = [
  { name: "Maison & Co", sym: "M" }, { name: "Terra Studio", sym: "T" }, { name: "Olive & Oak", sym: "O" },
  { name: "Bloom Works", sym: "B" }, { name: "Nordic Craft", sym: "N" }, { name: "Earth & Clay", sym: "E" },
  { name: "Woven Path", sym: "W" }, { name: "Sage Studio", sym: "S" },
];

export const TESTIMONIALS = [
  { name: "Sarah M.", loc: "New York", text: "Absolutely love everything I've ordered! The quality is unmatched and packaging is so thoughtful.", r: 5, img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { name: "James K.", loc: "London", text: "Found my new favourite home store. Every item feels curated with so much care and intention.", r: 5, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { name: "Priya L.", loc: "Toronto", text: "Shipping was fast and the products exceeded every expectation. Will definitely order again!", r: 5, img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
];

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: CartItem[];
}