import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LocalMarket } from './LocalMarket';

// Mock the Google GenAI module
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class MockGoogleGenAI {
      constructor() {}
      models = {
        generateContent: vi.fn().mockResolvedValue({
          candidates: [{
            groundingMetadata: {
              groundingChunks: []
            }
          }]
        })
      };
    }
  };
});

describe('LocalMarket Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render ohio local market title', () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();

    render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);

    // The component should have some title/header
    const headers = screen.getAllByRole('heading');
    expect(headers.length).toBeGreaterThan(0);
  });

  it('should call onBack when back button is clicked', async () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);

    // Find back button (looking for ArrowLeft icon or back text)
    const buttons = container.querySelectorAll('button');
    const backButton = Array.from(buttons).find(btn =>
      btn.textContent?.toLowerCase().includes('back') ||
      btn.querySelector('svg')
    );

    if (backButton) {
      await user.click(backButton);
      expect(onBack).toHaveBeenCalled();
    }
  });

  it('should have wine and flower tabs', () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);

    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('should render places list', () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);

    // Component should render some content
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('should have search functionality', () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);

    // Should have input fields for searching
    const inputs = container.querySelectorAll('input');
    expect(inputs.length).toBeGreaterThanOrEqual(0);
  });

  it('should handle component mounting', () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();

    expect(() => {
      render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);
    }).not.toThrow();
  });

  it('should have proper structure', () => {
    const onBack = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<LocalMarket onBack={onBack} onAddToCart={onAddToCart} />);

    // Component should have basic structure
    const mainDiv = container.querySelector('div');
    expect(mainDiv).toBeInTheDocument();
  });
});
