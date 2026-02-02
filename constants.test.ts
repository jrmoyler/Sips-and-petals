import { describe, it, expect } from 'vitest';
import { SENTIMENTS, PAIRINGS } from './constants';

describe('Constants Data Integrity', () => {
  describe('SENTIMENTS array', () => {
    it('should contain all four sentiment categories', () => {
      expect(SENTIMENTS).toHaveLength(4);
      expect(SENTIMENTS).toContain('Romance');
      expect(SENTIMENTS).toContain('Sympathy');
      expect(SENTIMENTS).toContain('Celebration');
      expect(SENTIMENTS).toContain('Self-Care');
    });

    it('should not contain duplicates', () => {
      const uniqueSentiments = [...new Set(SENTIMENTS)];
      expect(uniqueSentiments).toHaveLength(SENTIMENTS.length);
    });
  });

  describe('PAIRINGS array', () => {
    it('should contain pairing data', () => {
      expect(PAIRINGS.length).toBeGreaterThan(0);
    });

    it('should have unique IDs for all pairings', () => {
      const ids = PAIRINGS.map(p => p.id);
      const uniqueIds = [...new Set(ids)];
      expect(uniqueIds).toHaveLength(ids.length);
    });

    it('should have valid wine and flower products in each pairing', () => {
      PAIRINGS.forEach(pairing => {
        // Check wine
        expect(pairing.wine).toBeDefined();
        expect(pairing.wine.id).toBeTruthy();
        expect(pairing.wine.category).toBe('wine');
        expect(pairing.wine.price).toBeGreaterThan(0);
        expect(pairing.wine.name).toBeTruthy();
        expect(pairing.wine.image).toBeTruthy();

        // Check flower
        expect(pairing.flower).toBeDefined();
        expect(pairing.flower.id).toBeTruthy();
        expect(pairing.flower.category).toBe('flower');
        expect(pairing.flower.price).toBeGreaterThan(0);
        expect(pairing.flower.name).toBeTruthy();
        expect(pairing.flower.image).toBeTruthy();
      });
    });

    it('should have valid sentiment for each pairing', () => {
      PAIRINGS.forEach(pairing => {
        expect(SENTIMENTS).toContain(pairing.sentiment);
      });
    });

    it('should have curator notes for each pairing', () => {
      PAIRINGS.forEach(pairing => {
        expect(pairing.curatorNote).toBeTruthy();
        expect(pairing.curatorNote.length).toBeGreaterThan(10);
      });
    });

    it('should have valid pricing (price >= wine.price + flower.price)', () => {
      PAIRINGS.forEach(pairing => {
        const minimumPrice = pairing.wine.price + pairing.flower.price;
        expect(pairing.price).toBeGreaterThanOrEqual(minimumPrice);
      });
    });

    it('should have valid image URLs', () => {
      PAIRINGS.forEach(pairing => {
        expect(pairing.image).toMatch(/^https?:\/\//);
      });
    });

    it('should have at least one pairing per sentiment', () => {
      SENTIMENTS.forEach(sentiment => {
        const pairingsForSentiment = PAIRINGS.filter(p => p.sentiment === sentiment);
        expect(pairingsForSentiment.length).toBeGreaterThan(0);
      });
    });
  });
});
