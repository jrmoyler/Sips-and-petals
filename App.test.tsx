import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Mock the Google GenAI module
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class MockGoogleGenAI {
      constructor() {}
      models = {
        generateContent: vi.fn().mockResolvedValue({
          text: JSON.stringify({
            wineSuggestion: 'Test Wine',
            flowerSuggestion: 'Test Flower'
          }),
          candidates: [{
            content: {
              parts: []
            },
            groundingMetadata: {
              groundingChunks: []
            }
          }]
        })
      };
    }
  };
});

describe('App Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('should render age gate on initial load', () => {
    render(<App />);

    expect(screen.getByText('Age Verification')).toBeInTheDocument();
    expect(screen.getByText('I am 21+ Years Old')).toBeInTheDocument();
  });

  it('should show main content after age verification', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByText('I am 21+ Years Old'));

    await waitFor(() => {
      expect(screen.getByText('Pour the Wine.')).toBeInTheDocument();
    });
  });

  it('should remember age verification in localStorage', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByText('I am 21+ Years Old'));

    expect(localStorage.getItem('sipspetals_age_verified')).toBe('true');
  });

  it('should skip age gate if previously verified', () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    expect(screen.queryByText('Age Verification')).not.toBeInTheDocument();
    expect(screen.getByText('Pour the Wine.')).toBeInTheDocument();
  });

  it('should render hero section after age verification', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    expect(screen.getByText('Pour the Wine.')).toBeInTheDocument();
    expect(screen.getByText(/Smell the Roses/i)).toBeInTheDocument();
  });

  it('should render sentiment filter buttons', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    // Use getAllByText for items that appear multiple times (footer + filter buttons)
    const allPairingsButtons = screen.getAllByText('All Pairings');
    expect(allPairingsButtons.length).toBeGreaterThan(0);

    // Check for sentiment buttons (these may appear in footer too)
    expect(screen.getAllByText('Romance').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Sympathy').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Celebration').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Self-Care').length).toBeGreaterThan(0);
  });

  it('should filter pairings by sentiment', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');
    const user = userEvent.setup();

    render(<App />);

    // Click on Romance filter
    await user.click(screen.getByRole('button', { name: /Romance/i }));

    // The filter should be applied (visual change would indicate active state)
    const romanceButton = screen.getByRole('button', { name: /Romance/i });
    expect(romanceButton).toHaveClass('bg-merlot');
  });

  it('should open cart drawer when cart button is clicked', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');
    const user = userEvent.setup();

    const { container } = render(<App />);

    // Find the cart button
    const cartButton = container.querySelector('button.relative') as HTMLElement;
    if (cartButton) {
      await user.click(cartButton);

      await waitFor(() => {
        expect(screen.getByText('Your Selection')).toBeInTheDocument();
      });
    }
  });

  it('should open creator studio when design button is clicked', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByText('Design Your Own'));

    await waitFor(() => {
      expect(screen.getByText('Bespoke Pairing Studio')).toBeInTheDocument();
    });
  });

  it('should maintain cart state', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    // Cart should start empty
    const { container } = render(<App />);
    const cartButtons = container.querySelectorAll('button.relative');

    // Cart count badge should not be visible initially
    expect(screen.queryByText('1')).not.toBeInTheDocument();
  });

  it('should persist cart to localStorage', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    // Initially cart should be empty in localStorage
    const savedCart = localStorage.getItem('sipspetals_cart');
    expect(savedCart).toBeTruthy();
    expect(JSON.parse(savedCart!)).toEqual([]);
  });

  it('should load saved cart from localStorage', () => {
    localStorage.setItem('sipspetals_age_verified', 'true');
    localStorage.setItem('sipspetals_cart', JSON.stringify([
      {
        id: 'test-1',
        pairing: {
          id: 'p1',
          name: 'Test Pairing',
          price: 10000,
          sentiment: 'Romance',
          image: 'https://example.com/pairing.jpg',
          curatorNote: 'Test note',
          wine: {
            id: 'w1',
            name: 'Test Wine',
            category: 'wine',
            price: 5000,
            image: 'https://example.com/wine.jpg',
            attributes: {},
            description: 'Test wine'
          },
          flower: {
            id: 'f1',
            name: 'Test Flower',
            category: 'flower',
            price: 5000,
            image: 'https://example.com/flower.jpg',
            attributes: {},
            description: 'Test flower'
          }
        },
        quantity: 2
      }
    ]));

    render(<App />);

    // Cart count should show 2
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('should render value propositions section', () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    expect(screen.getByText('Curated Perfection')).toBeInTheDocument();
    expect(screen.getByText('Direct to Door')).toBeInTheDocument();
    expect(screen.getByText('Monthly Magic')).toBeInTheDocument();
  });

  it('should render subscription section', () => {
    localStorage.setItem('sipspetals_age_verified', 'true');

    render(<App />);

    expect(screen.getByText('The Monthly Pairing Club')).toBeInTheDocument();
    expect(screen.getByText(/Join our exclusive community/i)).toBeInTheDocument();
  });

  it('should switch to local market view', async () => {
    localStorage.setItem('sipspetals_age_verified', 'true');
    const user = userEvent.setup();

    render(<App />);

    // Click on Ohio Local button in header
    const ohioButton = screen.getByText('Ohio Local');
    await user.click(ohioButton);

    // Should now see local market content
    await waitFor(() => {
      // Local market view should be rendered
      expect(screen.queryByText('Pour the Wine.')).not.toBeInTheDocument();
    });
  });
});
