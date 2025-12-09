export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  category: string;
  tag?: 'Best Seller' | 'New' | 'Promo';
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  slug: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface CartItem extends Book {
  quantity: number;
}

export type ThemeColor = 'orange' | 'blue' | 'green';