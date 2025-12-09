import { Book, Category, Testimonial } from './types';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Fiksi', icon: '📖', slug: 'fiction' },
  { id: 2, name: 'Non-Fiksi', icon: '🧠', slug: 'non-fiction' },
  { id: 3, name: 'Bisnis', icon: '💼', slug: 'business' },
  { id: 4, name: 'Anak-anak', icon: '🧸', slug: 'kids' },
  { id: 5, name: 'Pendidikan', icon: '🎓', slug: 'education' },
  { id: 6, name: 'Self-help', icon: '🌱', slug: 'self-help' },
];

export const BEST_SELLERS: Book[] = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: 180000,
    originalPrice: 200000,
    rating: 5,
    category: "Self-help",
    image: "https://picsum.photos/seed/atomic/300/450",
    tag: "Best Seller"
  },
  {
    id: 2,
    title: "Psychology of Money",
    author: "Morgan Housel",
    price: 125000,
    rating: 4.8,
    category: "Bisnis",
    image: "https://picsum.photos/seed/money/300/450",
    tag: "Best Seller"
  },
  {
    id: 3,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    price: 110000,
    rating: 4.9,
    category: "Fiksi",
    image: "https://picsum.photos/seed/laut/300/450",
    tag: "Promo"
  },
  {
    id: 4,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    price: 98000,
    rating: 4.7,
    category: "Self-help",
    image: "https://picsum.photos/seed/filosofi/300/450"
  }
];

export const EDITORS_CHOICE: Book[] = [
  {
    id: 5,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 250000,
    rating: 4.9,
    category: "Non-Fiksi",
    image: "https://picsum.photos/seed/sapiens/300/450",
    tag: "New"
  },
  {
    id: 6,
    title: "Cantik Itu Luka",
    author: "Eka Kurniawan",
    price: 145000,
    rating: 4.6,
    category: "Fiksi",
    image: "https://picsum.photos/seed/cantik/300/450"
  },
  {
    id: 7,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 115000,
    originalPrice: 150000,
    rating: 4.8,
    category: "Bisnis",
    image: "https://picsum.photos/seed/rich/300/450",
    tag: "Promo"
  },
  {
    id: 8,
    title: "Dunia Sophie",
    author: "Jostein Gaarder",
    price: 165000,
    rating: 4.7,
    category: "Fiksi",
    image: "https://picsum.photos/seed/sophie/300/450"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Wijaya",
    role: "Mahasiswi",
    content: "Bukunya lengkap banget dan pengirimannya super cepat. Suka banget sama packagingnya yang aman!",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    rating: 5
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Entrepreneur",
    content: "Rekomendasi bukunya pas banget buat referensi bisnis. Diskonnya juga lumayan sering.",
    avatar: "https://picsum.photos/seed/budi/100/100",
    rating: 5
  },
  {
    id: 3,
    name: "Dinda Kirana",
    role: "Ibu Rumah Tangga",
    content: "Anak-anak suka banget buku cerita dari sini. Gambarnya bagus dan harganya terjangkau.",
    avatar: "https://picsum.photos/seed/dinda/100/100",
    rating: 4
  }
];