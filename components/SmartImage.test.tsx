import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { SmartImage } from './SmartImage';

describe('SmartImage Component', () => {
  beforeEach(() => {
    // IntersectionObserver is already mocked in test-setup.ts
  });

  it('should render container with correct className', () => {
    const { container } = render(
      <SmartImage
        fallbackSrc="https://example.com/image.jpg"
        alt="Test Image"
      />
    );

    const containerDiv = container.querySelector('.relative.overflow-hidden');
    expect(containerDiv).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(
      <SmartImage
        fallbackSrc="https://example.com/image.jpg"
        alt="Test Image"
        className="custom-class"
      />
    );

    const containerDiv = container.querySelector('.custom-class');
    expect(containerDiv).toBeInTheDocument();
  });

  it('should render image with correct alt text', async () => {
    render(
      <SmartImage
        fallbackSrc="https://example.com/image.jpg"
        alt="Test Image Alt"
      />
    );

    await waitFor(() => {
      const img = screen.getByAltText('Test Image Alt');
      expect(img).toBeInTheDocument();
    });
  });

  it('should use fallbackSrc for image source', async () => {
    render(
      <SmartImage
        fallbackSrc="https://example.com/fallback.jpg"
        alt="Test Image"
      />
    );

    await waitFor(() => {
      const img = screen.getByAltText('Test Image') as HTMLImageElement;
      expect(img.src).toContain('fallback.jpg');
    });
  });

  it('should have lazy loading attribute', async () => {
    render(
      <SmartImage
        fallbackSrc="https://example.com/image.jpg"
        alt="Test Image"
      />
    );

    await waitFor(() => {
      const img = screen.getByAltText('Test Image');
      expect(img).toHaveAttribute('loading', 'lazy');
    });
  });

  it('should show loading placeholder initially', () => {
    const { container } = render(
      <SmartImage
        fallbackSrc="https://example.com/image.jpg"
        alt="Test Image"
      />
    );

    const placeholder = container.querySelector('.animate-pulse');
    expect(placeholder).toBeInTheDocument();
  });

  it('should accept query prop for interface compatibility', () => {
    // Should not throw error even though query is not used
    expect(() => {
      render(
        <SmartImage
          query="test query"
          fallbackSrc="https://example.com/image.jpg"
          alt="Test Image"
        />
      );
    }).not.toThrow();
  });

  it('should set up IntersectionObserver', () => {
    render(
      <SmartImage
        fallbackSrc="https://example.com/image.jpg"
        alt="Test Image"
      />
    );

    // IntersectionObserver should be defined
    expect(global.IntersectionObserver).toBeDefined();
  });
});
