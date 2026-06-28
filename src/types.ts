export interface CoffeeItem {
  id: string;
  name: string;
  origin: string;
  roast: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark' | 'Extra Dark';
  notes: string;
  price: number;
  strength: string; // e.g. "90%"
  desc: string;
  image: string;
}

export interface CartItem {
  id: string; // unique combination of item.id + grind + size
  item: CoffeeItem;
  quantity: number;
  selectedGrind: string; // e.g. "Whole Bean", "Espresso", "Filter", "French Press"
  selectedSize: string; // e.g. "250g", "500g", "1kg"
}

export interface SubscriptionTier {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  frequency: string;
  features: string[];
  isPopular?: boolean;
}

export interface BrewStep {
  step: number;
  title: string;
  description: string;
}

export interface FarmLocation {
  name: string;
  altitude: string;
  process: string;
  variety: string;
  coordinates: { x: number; y: number }; // Relative percentage on custom illustration
}
