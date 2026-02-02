import { describe, it, expect } from 'vitest';
import type { Product, Pairing, CartItem, ViewState, Place } from './types';

describe('TypeScript Type Definitions', () => {
  describe('Product type', () => {
    it('should accept valid wine product', () => {
      const wine: Product = {
        id: 'w1',
        name: 'Test Wine',
        category: 'wine',
        price: 5000,
        image: 'https://example.com/wine.jpg',
        attributes: { body: 'Full', tannins: 'Soft' },
        description: 'A test wine'
      };

      expect(wine.category).toBe('wine');
      expect(wine.price).toBeGreaterThan(0);
    });

    it('should accept valid flower product', () => {
      const flower: Product = {
        id: 'f1',
        name: 'Test Flower',
        category: 'flower',
        price: 3000,
        image: 'https://example.com/flower.jpg',
        attributes: { scent: 'Sweet', color: 'Red' },
        description: 'A test flower'
      };

      expect(flower.category).toBe('flower');
      expect(flower.price).toBeGreaterThan(0);
    });
  });

  describe('Pairing type', () => {
    it('should accept valid pairing with all sentiments', () => {
      const sentiments: Array<'Romance' | 'Sympathy' | 'Celebration' | 'Self-Care'> =
        ['Romance', 'Sympathy', 'Celebration', 'Self-Care'];

      sentiments.forEach(sentiment => {
        const pairing: Pairing = {
          id: 'p1',
          name: 'Test Pairing',
          wine: {} as Product,
          flower: {} as Product,
          curatorNote: 'A test note',
          sentiment: sentiment,
          price: 8000,
          image: 'https://example.com/pairing.jpg'
        };

        expect(pairing.sentiment).toBe(sentiment);
      });
    });
  });

  describe('CartItem type', () => {
    it('should accept valid cart item', () => {
      const cartItem: CartItem = {
        id: 'cart1',
        pairing: {} as Pairing,
        quantity: 2
      };

      expect(cartItem.quantity).toBeGreaterThan(0);
    });
  });

  describe('ViewState type', () => {
    it('should accept valid view states', () => {
      const homeView: ViewState = 'home';
      const marketView: ViewState = 'local-market';

      expect(homeView).toBe('home');
      expect(marketView).toBe('local-market');
    });
  });

  describe('Place type', () => {
    it('should accept valid place with required fields', () => {
      const place: Place = {
        name: 'Test Place',
        formattedAddress: '123 Test St'
      };

      expect(place.name).toBeTruthy();
      expect(place.formattedAddress).toBeTruthy();
    });

    it('should accept place with optional fields', () => {
      const place: Place = {
        name: 'Test Place',
        formattedAddress: '123 Test St',
        rating: 4.5,
        userRatingCount: 100,
        websiteUri: 'https://example.com',
        location: {
          latitude: 40.7128,
          longitude: -74.0060
        },
        image: 'https://example.com/place.jpg'
      };

      expect(place.rating).toBe(4.5);
      expect(place.location?.latitude).toBe(40.7128);
    });
  });
});
