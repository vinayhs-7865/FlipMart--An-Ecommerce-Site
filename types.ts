export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  tags: string[];
  stock: number;
  // Variants
  colors?: string[];
  sizes?: string[];
  storage?: string[];
  ram?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  cartItemId: string; // Unique ID for product + variant combo
  selectedColor?: string;
  selectedSize?: string;
  selectedStorage?: string;
  selectedRam?: string;
}

export interface User {
  name: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isTyping?: boolean;
}