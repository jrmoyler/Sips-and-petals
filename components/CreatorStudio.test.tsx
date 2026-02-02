import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CreatorStudio } from './CreatorStudio';

// Mock the Google GenAI module
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class MockGoogleGenAI {
      constructor() {}
      models = {
        generateContent: vi.fn().mockResolvedValue({
          text: JSON.stringify({
            wineSuggestion: 'Test Wine Suggestion',
            flowerSuggestion: 'Test Flower Suggestion'
          }),
          candidates: [{
            content: {
              parts: [{
                inlineData: {
                  data: 'base64encodeddata'
                }
              }]
            }
          }]
        })
      };
    }
  };
});

describe('CreatorStudio Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render studio title', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    expect(screen.getByText('Bespoke Pairing Studio')).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    const closeButton = container.querySelector('button.rounded-full') as HTMLElement;
    await user.click(closeButton);

    expect(onClose).toHaveBeenCalled();
  });

  it('should render concierge service section', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    expect(screen.getByText('Concierge Service')).toBeInTheDocument();
  });

  it('should have mood input field', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    const inputs = container.querySelectorAll('input, textarea');
    expect(inputs.length).toBeGreaterThan(0);
  });

  it('should render wine section', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    // Look for wine-related text
    const elements = screen.getAllByText(/wine/i);
    expect(elements.length).toBeGreaterThan(0);
  });

  it('should render flower section', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    // Look for flower-related text
    const elements = screen.getAllByText(/flower/i);
    expect(elements.length).toBeGreaterThan(0);
  });

  it('should have full-screen overlay', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    const overlay = container.querySelector('.fixed.inset-0');
    expect(overlay).toBeInTheDocument();
  });

  it('should have z-index 50 for overlay', () => {
    const onClose = vi.fn();
    const onAddToCart = vi.fn();

    const { container } = render(<CreatorStudio onClose={onClose} onAddToCart={onAddToCart} />);

    const overlay = container.querySelector('.z-50');
    expect(overlay).toBeInTheDocument();
  });
});
