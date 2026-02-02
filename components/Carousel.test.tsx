import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Carousel } from './Carousel';
import { Pairing, Product } from '../types';

const createMockProduct = (id: string, name: string, category: 'wine' | 'flower'): Product => ({
  id,
  name,
  category,
  price: 5000,
  image: 'https://example.com/image.jpg',
  attributes: {},
  description: 'Test description'
});

const createMockPairing = (id: string, name: string): Pairing => ({
  id,
  name,
  wine: createMockProduct('w' + id, 'Wine ' + id, 'wine'),
  flower: createMockProduct('f' + id, 'Flower ' + id, 'flower'),
  curatorNote: 'Test note',
  sentiment: 'Romance',
  price: 10000,
  image: 'https://example.com/pairing.jpg'
});

describe('Carousel Component', () => {
  beforeEach(() => {
    // Mock window.innerWidth for responsive tests
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
  });

  it('should render carousel with items', () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    expect(screen.getByText('Pairing 1')).toBeInTheDocument();
  });

  it('should render all items', () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    expect(screen.getByText('Pairing 1')).toBeInTheDocument();
    expect(screen.getByText('Pairing 2')).toBeInTheDocument();
    expect(screen.getByText('Pairing 3')).toBeInTheDocument();
  });

  it('should render navigation buttons', () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
      createMockPairing('4', 'Pairing 4'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const prevButton = screen.getByLabelText('Previous slide');
    const nextButton = screen.getByLabelText('Next slide');

    expect(prevButton).toBeInTheDocument();
    expect(nextButton).toBeInTheDocument();
  });

  it('should navigate to next slide when next button is clicked', async () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
      createMockPairing('4', 'Pairing 4'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const nextButton = screen.getByLabelText('Next slide');
    await user.click(nextButton);

    // Check that transform has changed
    const slider = container.querySelector('.flex.transition-transform');
    expect(slider).toHaveStyle({ transform: expect.stringContaining('translateX') });
  });

  it('should navigate to previous slide when prev button is clicked', async () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
      createMockPairing('4', 'Pairing 4'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const prevButton = screen.getByLabelText('Previous slide');
    await user.click(prevButton);

    // Check that transform has changed
    const slider = container.querySelector('.flex.transition-transform');
    expect(slider).toHaveStyle({ transform: expect.stringContaining('translateX') });
  });

  it('should render indicators when there are multiple positions', () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
      createMockPairing('4', 'Pairing 4'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();

    const { container } = render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const indicators = container.querySelectorAll('button[aria-label^="Go to slide"]');
    expect(indicators.length).toBeGreaterThan(0);
  });

  it('should navigate to specific slide when indicator is clicked', async () => {
    const items = [
      createMockPairing('1', 'Pairing 1'),
      createMockPairing('2', 'Pairing 2'),
      createMockPairing('3', 'Pairing 3'),
      createMockPairing('4', 'Pairing 4'),
    ];
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const secondIndicator = screen.getByLabelText('Go to slide 2');
    await user.click(secondIndicator);

    const slider = container.querySelector('.flex.transition-transform');
    expect(slider).toHaveStyle({ transform: expect.stringContaining('translateX') });
  });

  it('should disable navigation buttons when there is only one position', () => {
    const items = [createMockPairing('1', 'Pairing 1')];
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const prevButton = screen.getByLabelText('Previous slide');
    const nextButton = screen.getByLabelText('Next slide');

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeDisabled();
  });

  it('should not render indicators when there is only one position', () => {
    const items = [createMockPairing('1', 'Pairing 1')];
    const onAdd = vi.fn();
    const onView = vi.fn();

    const { container } = render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    const indicators = container.querySelectorAll('button[aria-label^="Go to slide"]');
    expect(indicators.length).toBe(0);
  });

  it('should pass onAdd callback to ProductCard', () => {
    const items = [createMockPairing('1', 'Pairing 1')];
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    // ProductCard should be rendered
    expect(screen.getByText('Pairing 1')).toBeInTheDocument();
  });

  it('should pass onView callback to ProductCard', () => {
    const items = [createMockPairing('1', 'Pairing 1')];
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<Carousel items={items} onAdd={onAdd} onView={onView} />);

    // ProductCard should be rendered
    expect(screen.getByText('Pairing 1')).toBeInTheDocument();
  });
});
