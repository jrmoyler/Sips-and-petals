import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Logo } from './Logo';

describe('Logo Component', () => {
  it('should render SVG element', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should have correct viewBox', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 200 200');
  });

  it('should apply default className', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('h-12', 'w-auto');
  });

  it('should apply custom className', () => {
    const { container } = render(<Logo className="h-16 w-16" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('h-16', 'w-16');
  });

  it('should use default color (currentColor)', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    const paths = svg?.querySelectorAll('path[fill]');

    // Check that at least one path has currentColor fill
    expect(paths?.[0]).toHaveAttribute('fill', 'currentColor');
  });

  it('should apply custom color', () => {
    const { container } = render(<Logo color="#FF0000" />);
    const svg = container.querySelector('svg');
    const filledPaths = svg?.querySelectorAll('path[fill]');

    // Check that paths have the custom color
    expect(filledPaths?.[0]).toHaveAttribute('fill', '#FF0000');
  });

  it('should contain bottle silhouette elements', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    const paths = svg?.querySelectorAll('path');

    // Should have multiple path elements for the bottle design
    expect(paths?.length).toBeGreaterThan(0);
  });

  it('should contain decorative circles', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    const circles = svg?.querySelectorAll('circle');

    // Should have decorative circles
    expect(circles?.length).toBeGreaterThan(0);
  });

  it('should have no fill attribute on root SVG', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('fill', 'none');
  });
});
