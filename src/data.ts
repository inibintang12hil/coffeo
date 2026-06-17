import { Product } from './types';

export const RECENT_PRODUCTS: Product[] = [
  {
    id: 'recent-1',
    name: 'Spice iceland blend',
    price: 12,
    description: 'A special blend with light hints of aromatic sweet spices and a subtle cool refreshing finish, roasted to light-medium structure.',
    category: 'Blend',
    bagStyle: 'white',
    type: 'bag',
    rating: 4.8
  },
  {
    id: 'recent-2',
    name: 'Hair blender',
    price: 12,
    description: 'Our iconic breakfast roast. Full-bodied, satisfyingly sweet, complex, with hints of brown sugar and cherry, designed to jumpstart your day.',
    category: 'Blend',
    bagStyle: 'pink',
    type: 'bag',
    rating: 4.9
  },
  {
    id: 'recent-3',
    name: 'Col brew blend',
    price: 16,
    description: 'Specially ground and selected beans for cold extraction. Bold chocolatey undertones, low acidity, and a smooth, creamy mouthfeel.',
    category: 'Blend',
    bagStyle: 'brown',
    type: 'bag',
    rating: 4.7
  },
  {
    id: 'recent-4',
    name: 'Honduras EL Puente',
    price: 80,
    description: 'Ultra-rare single-estate micro-lot coffee. Strikingly clean profile with notes of orange blossom honey, jasmine, and yellow peach.',
    category: 'Single origin',
    bagStyle: 'dark',
    type: 'bag',
    rating: 5.0
  }
];

export const SPECIALS_PRODUCTS: Product[] = [
  // --- Accessories Tab ---
  {
    id: 'acc-1',
    name: 'Miele CM6 Thermal Carafe',
    price: 12,
    originalPrice: 34,
    description: 'Double-walled stainless steel thermal coffee carafe, holds temperature for up to 12 hours. Sleek aesthetic.',
    category: 'Accessories',
    badge: '%20',
    type: 'equipment',
    image: 'moka', // Will draw a beautiful moka/carafe graphic
  },
  {
    id: 'acc-2',
    name: 'NEW . Ember Cup',
    price: 6.48,
    originalPrice: 9.66,
    description: 'Smart heated cup that maintains your preferred drinking temperature perfectly, controlled via on-cup sensors.',
    category: 'Accessories',
    badge: 'NEW',
    type: 'equipment',
    image: 'cup', // Will draw a beautiful heated cup graphic
  },
  {
    id: 'acc-3',
    name: 'Espro P3 French Press',
    price: 5.22,
    originalPrice: 6.88,
    description: 'Double-filter design prevents gritted residue in your coffee. Heavy duty borosilicate glass framework.',
    category: 'Accessories',
    badge: '%20',
    type: 'equipment',
    image: 'press', // Will draw a beautiful French press graphic
  }
];

export const CATEGORY_PRODUCTS: Record<string, Product[]> = {
  'Accessories': SPECIALS_PRODUCTS,
  'Coffee beans': [
    {
      id: 'bean-1',
      name: 'Ethiopia Yirgacheffe G1',
      price: 14,
      originalPrice: 17.5,
      description: 'Floral, citrus-toned single origin with an exceptionally clean body and vibrant notes of tea-like lemon peel.',
      category: 'Coffee beans',
      badge: 'NEW',
      bagStyle: 'pink',
      type: 'bag'
    },
    {
      id: 'bean-2',
      name: 'Colombia Supremo Huila',
      price: 15,
      description: 'Rich, caramel sweetness with mild citric acidity. Perfect balanced body for daily manual brews.',
      category: 'Coffee beans',
      bagStyle: 'brown',
      type: 'bag'
    },
    {
      id: 'bean-3',
      name: 'Sumatra Mandheling Lintong',
      price: 18,
      originalPrice: 22.5,
      description: 'Deep earthy flavor with notes of cedar wood, dark chocolate, and a complex herbaceous undertone.',
      category: 'Coffee beans',
      badge: '%20',
      bagStyle: 'dark',
      type: 'bag'
    }
  ],
  'Apparel': [
    {
      id: 'app-1',
      name: 'Coffeo Canvas Tote Bag',
      price: 15,
      description: 'Durable, screen-printed thick cotton tote bag for carrying your everyday coffee gear in style.',
      category: 'Apparel',
      type: 'other'
    },
    {
      id: 'app-2',
      name: 'Coffeo Genuine Barista Apron',
      price: 24,
      originalPrice: 30,
      description: 'Water-resistant wax-canvas apron with genuine leather pockets and dual shoulder straps.',
      category: 'Apparel',
      badge: '%20',
      type: 'other'
    },
    {
      id: 'app-3',
      name: 'Coffeo Aesthetic Hoodie',
      price: 45,
      description: 'Heavyweight organic cotton sweater featuring embroidered minimalist coffee leaf layout.',
      category: 'Apparel',
      type: 'other'
    }
  ],
  'Instant Coffee': [
    {
      id: 'inst-1',
      name: 'Premium Mocha Sticks (10x)',
      price: 8,
      description: 'Rich microground espresso blended with organic velvet cocoa. Just add hot water.',
      category: 'Instant Coffee',
      type: 'other'
    },
    {
      id: 'inst-2',
      name: 'Organic Latte Sticks (15x)',
      price: 10,
      originalPrice: 12.5,
      description: 'Instant latte crafted with high-grade espresso and grass-fed dehydrated milk powder.',
      category: 'Instant Coffee',
      badge: '%20',
      type: 'other'
    }
  ],
  'Boundle': [
    {
      id: 'bun-1',
      name: 'Home Barista Master Kit',
      price: 95,
      originalPrice: 120,
      description: 'An ultimate combo including a ceramic manual burr grinder, standard pour-over dripper, filter papers, and a 250g coffee bag.',
      category: 'Boundle',
      badge: '%20',
      type: 'other'
    },
    {
      id: 'bun-2',
      name: 'Espresso Starter Bundle',
      price: 48,
      description: 'Features 3 distinct signature bag blends (Spice Iceland, Hair Blender, Cold Brew) to start your Coffeo journey.',
      category: 'Boundle',
      type: 'other'
    }
  ]
};
