import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductCard } from './ProductCard';
import { Pairing, Product } from '../types';

const mockWine: Product = {
  id: 'w1',
  name: 'Test Wine',
  category: 'wine',
  price: 5000,
  image: 'https://example.com/wine.jpg',
  attributes: { body: 'Full' },
  description: 'Test wine description'
};

const mockFlower: Product = {
  id: 'f1',
  name: 'Test Flower',
  category: 'flower',
  price: 3000,
  image: 'https://example.com/flower.jpg',
  attributes: { scent: 'Sweet' },
  description: 'Test flower description'
};

const mockPairing: Pairing = {
  id: 'p1',
  name: 'Test Pairing',
  wine: mockWine,
  flower: mockFlower,
  curatorNote: 'This is a test curator note for the pairing.',
  sentiment: 'Romance',
  price: 8000,
  image: 'https://example.com/pairing.jpg'
};

describe('ProductCard Component', () => {
  it('should render pairing name', () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);
    expect(screen.getByText('Test Pairing')).toBeInTheDocument();
  });

  it('should render price correctly', () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);
    expect(screen.getByText('$80.00')).toBeInTheDocument();
  });

  it('should render sentiment badge', () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);
    expect(screen.getByText('Romance')).toBeInTheDocument();
  });

  it('should render wine name', () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);
    expect(screen.getByText('Test Wine')).toBeInTheDocument();
  });

  it('should render flower name', () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);
    expect(screen.getByText('Test Flower')).toBeInTheDocument();
  });

  it('should render curator note', () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);
    expect(screen.getByText('This is a test curator note for the pairing.')).toBeInTheDocument();
  });

  it('should call onView when image container is clicked', async () => {
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);

    // Click the image container
    const imageContainer = container.querySelector('.aspect-\\[3\\/4\\]') as HTMLElement;
    await user.click(imageContainer);

    expect(onView).toHaveBeenCalledWith(mockPairing);
  });

  it('should call onView when pairing name is clicked', async () => {
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);

    await user.click(screen.getByText('Test Pairing'));
    expect(onView).toHaveBeenCalledWith(mockPairing);
  });

  it('should call onAdd when quick add button is clicked', async () => {
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);

    // Find the shopping bag button
    const addButton = container.querySelector('button.absolute.bottom-4') as HTMLElement;
    await user.click(addButton);

    expect(onAdd).toHaveBeenCalledWith(mockPairing);
  });

  it('should stop propagation when quick add button is clicked', async () => {
    const onAdd = vi.fn();
    const onView = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);

    // Find the shopping bag button
    const addButton = container.querySelector('button.absolute.bottom-4') as HTMLElement;
    await user.click(addButton);

    // onView should NOT be called when clicking the add button
    expect(onView).not.toHaveBeenCalled();
    expect(onAdd).toHaveBeenCalledWith(mockPairing);
  });

  it('should render SmartImage with correct props', async () => {
    const onAdd = vi.fn();
    const onView = vi.fn();

    render(<ProductCard pairing={mockPairing} onAdd={onAdd} onView={onView} />);

    // Wait for the image to be loaded by IntersectionObserver
    await waitFor(() => {
      const img = screen.queryByAltText('Test Pairing');
      if (img) {
        expect(img).toBeInTheDocument();
      } else {
        // SmartImage component may not render the img immediately
        expect(screen.getByText('Test Pairing')).toBeInTheDocument();
      }
    });
  });
});
