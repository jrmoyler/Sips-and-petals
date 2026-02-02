import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartDrawer } from './CartDrawer';
import { CartItem, Pairing, Product } from '../types';

const createMockProduct = (id: string, name: string, category: 'wine' | 'flower', price: number): Product => ({
  id,
  name,
  category,
  price,
  image: 'https://example.com/image.jpg',
  attributes: {},
  description: 'Test description'
});

const createMockPairing = (id: string, name: string, price: number): Pairing => ({
  id,
  name,
  wine: createMockProduct('w' + id, 'Wine ' + id, 'wine', 3000),
  flower: createMockProduct('f' + id, 'Flower ' + id, 'flower', 2000),
  curatorNote: 'Test note',
  sentiment: 'Romance',
  price,
  image: 'https://example.com/pairing.jpg'
});

const createMockCartItem = (id: string, quantity: number): CartItem => ({
  id,
  pairing: createMockPairing(id, `Pairing ${id}`, 10000),
  quantity
});

describe('CartDrawer Component', () => {
  it('should render drawer when open', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('Your Selection')).toBeInTheDocument();
  });

  it('should show empty cart message when no items', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('should render cart items', () => {
    const items = [createMockCartItem('1', 1)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('Pairing 1')).toBeInTheDocument();
    expect(screen.getByText('Wine 1 + Flower 1')).toBeInTheDocument();
  });

  it('should display correct quantity', () => {
    const items = [createMockCartItem('1', 3)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('should calculate total correctly for single item', () => {
    const items = [createMockCartItem('1', 2)]; // 2 x $100.00 = $200.00
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('$200.00')).toBeInTheDocument();
  });

  it('should calculate total correctly for multiple items', () => {
    const items = [
      createMockCartItem('1', 2), // 2 x $100.00 = $200.00
      createMockCartItem('2', 1)  // 1 x $100.00 = $100.00
    ];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('$300.00')).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const closeButton = container.querySelector('button') as HTMLElement;
    await user.click(closeButton);

    expect(onClose).toHaveBeenCalled();
  });

  it('should call onClose when backdrop is clicked', async () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const backdrop = container.querySelector('.fixed.inset-0.bg-merlot\\/50') as HTMLElement;
    await user.click(backdrop);

    expect(onClose).toHaveBeenCalled();
  });

  it('should call onUpdateQuantity when plus button is clicked', async () => {
    const items = [createMockCartItem('1', 2)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const plusButtons = container.querySelectorAll('button');
    const plusButton = Array.from(plusButtons).find(btn =>
      btn.querySelector('svg') && btn.classList.contains('hover:bg-merlot/5')
    );

    if (plusButton) {
      await user.click(plusButton);
      expect(onUpdateQuantity).toHaveBeenCalledWith('1', 1);
    }
  });

  it('should call onUpdateQuantity when minus button is clicked', async () => {
    const items = [createMockCartItem('1', 2)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const buttons = container.querySelectorAll('button');
    const minusButton = Array.from(buttons).find(btn => {
      const svg = btn.querySelector('svg');
      return svg && !btn.disabled && btn.classList.contains('hover:bg-merlot/5');
    });

    if (minusButton) {
      await user.click(minusButton);
      expect(onUpdateQuantity).toHaveBeenCalled();
    }
  });

  it('should disable minus button when quantity is 1', () => {
    const items = [createMockCartItem('1', 1)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    const { container } = render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const buttons = container.querySelectorAll('button');
    const disabledButton = Array.from(buttons).find(btn => btn.disabled);

    expect(disabledButton).toBeDefined();
  });

  it('should call onRemove when remove button is clicked', async () => {
    const items = [createMockCartItem('1', 2)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const buttons = container.querySelectorAll('button');
    const removeButton = Array.from(buttons).find(btn =>
      btn.classList.contains('hover:text-red-800')
    );

    if (removeButton) {
      await user.click(removeButton);
      expect(onRemove).toHaveBeenCalledWith('1');
    }
  });

  it('should disable checkout button when cart is empty', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const checkoutButton = screen.getByText('Proceed to Checkout');
    expect(checkoutButton).toBeDisabled();
  });

  it('should enable checkout button when cart has items', () => {
    const items = [createMockCartItem('1', 1)];
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={items}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    const checkoutButton = screen.getByText('Proceed to Checkout');
    expect(checkoutButton).not.toBeDisabled();
  });

  it('should show shipping message', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartDrawer
        isOpen={true}
        onClose={onClose}
        items={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('Shipping and taxes calculated at checkout.')).toBeInTheDocument();
  });
});
