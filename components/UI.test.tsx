import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, SectionHeader, Price, Badge } from './UI';

describe('UI Components', () => {
  describe('Button', () => {
    it('should render children text', () => {
      render(<Button>Click Me</Button>);
      expect(screen.getByText('Click Me')).toBeInTheDocument();
    });

    it('should call onClick handler when clicked', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(<Button onClick={handleClick}>Click Me</Button>);
      await user.click(screen.getByText('Click Me'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should apply primary variant styles by default', () => {
      render(<Button>Primary Button</Button>);
      const button = screen.getByText('Primary Button');
      expect(button).toHaveClass('bg-merlot');
    });

    it('should apply outline variant styles', () => {
      render(<Button variant="outline">Outline Button</Button>);
      const button = screen.getByText('Outline Button');
      expect(button).toHaveClass('border-merlot');
    });

    it('should apply ghost variant styles', () => {
      render(<Button variant="ghost">Ghost Button</Button>);
      const button = screen.getByText('Ghost Button');
      expect(button).toHaveClass('text-merlot');
    });

    it('should be disabled when disabled prop is true', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(<Button onClick={handleClick} disabled>Disabled Button</Button>);
      const button = screen.getByText('Disabled Button');

      expect(button).toBeDisabled();
      await user.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('should apply custom className', () => {
      render(<Button className="custom-class">Custom Button</Button>);
      const button = screen.getByText('Custom Button');
      expect(button).toHaveClass('custom-class');
    });

    it('should handle empty children', () => {
      render(<Button />);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });
  });

  describe('SectionHeader', () => {
    it('should render title', () => {
      render(<SectionHeader title="Test Title" />);
      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('should render subtitle when provided', () => {
      render(<SectionHeader title="Test Title" subtitle="Test Subtitle" />);
      expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
    });

    it('should not render subtitle when not provided', () => {
      render(<SectionHeader title="Test Title" />);
      expect(screen.queryByText('Test Subtitle')).not.toBeInTheDocument();
    });

    it('should render decorative divider', () => {
      const { container } = render(<SectionHeader title="Test Title" />);
      const divider = container.querySelector('.w-16.h-0\\.5.bg-merlot');
      expect(divider).toBeInTheDocument();
    });
  });

  describe('Price', () => {
    it('should format price in cents to dollars', () => {
      render(<Price amount={5000} />);
      expect(screen.getByText('$50.00')).toBeInTheDocument();
    });

    it('should handle zero price', () => {
      render(<Price amount={0} />);
      expect(screen.getByText('$0.00')).toBeInTheDocument();
    });

    it('should handle decimal prices correctly', () => {
      render(<Price amount={1234} />);
      expect(screen.getByText('$12.34')).toBeInTheDocument();
    });

    it('should handle large prices', () => {
      render(<Price amount={999999} />);
      expect(screen.getByText('$9999.99')).toBeInTheDocument();
    });

    it('should always show two decimal places', () => {
      render(<Price amount={100} />);
      expect(screen.getByText('$1.00')).toBeInTheDocument();
    });
  });

  describe('Badge', () => {
    it('should render children text', () => {
      render(<Badge>Romance</Badge>);
      expect(screen.getByText('Romance')).toBeInTheDocument();
    });

    it('should apply correct styling classes', () => {
      render(<Badge>Test Badge</Badge>);
      const badge = screen.getByText('Test Badge');
      expect(badge).toHaveClass('px-2', 'py-1', 'text-xs', 'uppercase');
    });

    it('should handle empty children', () => {
      const { container } = render(<Badge />);
      const badge = container.querySelector('.inline-block');
      expect(badge).toBeInTheDocument();
    });
  });
});
