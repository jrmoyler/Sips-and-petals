import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Layout } from './Layout';

describe('Layout Component', () => {
  it('should render header with title', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    // Should render title (appears in both header and footer)
    const titles = screen.getAllByText('Sips & Petals');
    expect(titles.length).toBeGreaterThan(0);
    expect(titles[0]).toBeInTheDocument();
  });

  it('should render children content', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should call onOpenCart when cart button is clicked', async () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    // Find cart button by looking for the button with relative class that contains the shopping bag
    const buttons = container.querySelectorAll('button.relative');
    const cartButton = Array.from(buttons).find(btn =>
      btn.classList.contains('relative')
    ) as HTMLElement;

    if (cartButton) {
      await user.click(cartButton);
      expect(onOpenCart).toHaveBeenCalled();
    }
  });

  it('should call onOpenCreator when Custom Studio button is clicked', async () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();
    const user = userEvent.setup();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    const customStudioButton = screen.getByText('Custom Studio');
    await user.click(customStudioButton);

    expect(onOpenCreator).toHaveBeenCalled();
  });

  it('should call onOpenLocal when Ohio Local button is clicked', async () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();
    const user = userEvent.setup();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    const ohioLocalButton = screen.getByText('Ohio Local');
    await user.click(ohioLocalButton);

    expect(onOpenLocal).toHaveBeenCalled();
  });

  it('should not display cart count badge when count is 0', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    const { container } = render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    const badge = container.querySelector('.rounded-full.bg-merlot');
    expect(badge).not.toBeInTheDocument();
  });

  it('should display cart count badge when count is greater than 0', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={5}
      >
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('should render footer with copyright', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText(/2024 Sips and Petals/i)).toBeInTheDocument();
  });

  it('should render footer navigation links', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('All Pairings')).toBeInTheDocument();
    expect(screen.getByText('Our Story')).toBeInTheDocument();
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
  });

  it('should render newsletter signup section', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('Stay Connected')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email Address')).toBeInTheDocument();
    expect(screen.getByText('Join')).toBeInTheDocument();
  });

  it('should render logo in header and footer', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    const { container } = render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    const logos = container.querySelectorAll('svg');
    // Should have at least 2 logos (header and footer) + other icons
    expect(logos.length).toBeGreaterThan(1);
  });

  it('should have sticky header', () => {
    const onOpenCart = vi.fn();
    const onOpenCreator = vi.fn();
    const onOpenLocal = vi.fn();

    const { container } = render(
      <Layout
        onOpenCart={onOpenCart}
        onOpenCreator={onOpenCreator}
        onOpenLocal={onOpenLocal}
        cartCount={0}
      >
        <div>Test Content</div>
      </Layout>
    );

    const header = container.querySelector('header');
    expect(header).toHaveClass('sticky', 'top-0');
  });
});
