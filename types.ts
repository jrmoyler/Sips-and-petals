export interface Product {
  id: string;
  name: string;
  category: 'flower' | 'wine';
  price: number; // in cents
  image: string;
  attributes: Record<string, string>;
  description: string;
}

export interface Pairing {
  id: string;
  name: string;
  wine: Product;
  flower: Product;
  curatorNote: string;
  sentiment: 'Romance' | 'Sympathy' | 'Celebration' | 'Self-Care';
  price: number; // in cents
  image: string;
}

export interface CartItem {
  id: string;
  pairing: Pairing;
  quantity: number;
}

export type ViewState = 'home' | 'local-market';

export interface Place {
  name: string;
  formattedAddress: string;
  rating?: number;
  userRatingCount?: number;
  websiteUri?: string;
  location?: {
      latitude: number;
      longitude: number;
  };
  image?: string;
}