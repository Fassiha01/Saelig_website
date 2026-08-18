export type PageType = 'Home' | 'Story' | 'Offerings' | 'Product' | 'Sanctuary' | 'Contact';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: 'Skincare' | 'Apparel' | 'Jewelry' | 'Cards';
  rating: number;
  reviewsCount: number;
  description: string;
  ritualInstructions: string;
  notes: string[];
  inStock: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OracleCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  mantra: string;
  guidance: string;
  element: 'Aether' | 'Fire' | 'Water' | 'Earth';
}

export interface Belief {
  title: string;
  text: string;
  iconName?: string;
}

export interface DailyPractice {
  time: 'Morning' | 'Midday' | 'Evening';
  title: string;
  description: string;
  mantra: string;
  duration: string;
}

export interface OfferingItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  features: string[];
  ritualQuote: string;
}
