export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string; // e.g. Blend, Single Origin, Accessories, Coffee beans, Apparel, Instant Coffee, Boundle
  badge?: string; // e.g. "%20", "NEW"
  bagStyle?: 'white' | 'pink' | 'brown' | 'dark'; // styles for the canvas-drawn bag mockup
  rating?: number;
  image?: string; // used for custom non-bag products (like cups, French presses, etc.)
  type: 'bag' | 'equipment' | 'other';
}

export interface CartItem {
  product: Product;
  quantity: number;
}
