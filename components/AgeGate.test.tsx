import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AgeGate } from './AgeGate';

describe('AgeGate Component', () => {
  it('should render when visible', () => {
    const onVerify = vi.fn();
    render(<AgeGate onVerify={onVerify} />);

    expect(screen.getByText('Sips & Petals')).toBeInTheDocument();
    expect(screen.getByText('Age Verification')).toBeInTheDocument();
  });

  it('should render verification message', () => {
    const onVerify = vi.fn();
    render(<AgeGate onVerify={onVerify} />);

    expect(screen.getByText(/To enter our curated marketplace/i)).toBeInTheDocument();
  });

  it('should render both age verification buttons', () => {
    const onVerify = vi.fn();
    render(<AgeGate onVerify={onVerify} />);

    expect(screen.getByText('I am 21+ Years Old')).toBeInTheDocument();
    expect(screen.getByText('I am under 21')).toBeInTheDocument();
  });

  it('should call onVerify and hide when "Yes" button is clicked', async () => {
    const onVerify = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<AgeGate onVerify={onVerify} />);

    await user.click(screen.getByText('I am 21+ Years Old'));

    expect(onVerify).toHaveBeenCalledTimes(1);

    // Component should not be visible anymore
    expect(container.querySelector('.fixed.inset-0')).not.toBeInTheDocument();
  });

  it('should show error message when "No" button is clicked', async () => {
    const onVerify = vi.fn();
    const user = userEvent.setup();

    render(<AgeGate onVerify={onVerify} />);

    await user.click(screen.getByText('I am under 21'));

    expect(screen.getByText('You must be of legal drinking age to enter this site.')).toBeInTheDocument();
    expect(onVerify).not.toHaveBeenCalled();
  });

  it('should not show error message initially', () => {
    const onVerify = vi.fn();
    render(<AgeGate onVerify={onVerify} />);

    expect(screen.queryByText('You must be of legal drinking age to enter this site.')).not.toBeInTheDocument();
  });

  it('should render logo', () => {
    const onVerify = vi.fn();
    const { container } = render(<AgeGate onVerify={onVerify} />);

    const logo = container.querySelector('svg');
    expect(logo).toBeInTheDocument();
  });

  it('should render security badge', () => {
    const onVerify = vi.fn();
    render(<AgeGate onVerify={onVerify} />);

    expect(screen.getByText('Secure & Compliant Entry')).toBeInTheDocument();
  });

  it('should have proper overlay styling', () => {
    const onVerify = vi.fn();
    const { container } = render(<AgeGate onVerify={onVerify} />);

    const overlay = container.querySelector('.fixed.inset-0');
    expect(overlay).toHaveClass('z-50', 'bg-merlot/95', 'backdrop-blur-sm');
  });

  it('should remain visible after showing error', async () => {
    const onVerify = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<AgeGate onVerify={onVerify} />);

    await user.click(screen.getByText('I am under 21'));

    // Component should still be visible after showing error
    expect(container.querySelector('.fixed.inset-0')).toBeInTheDocument();
    expect(screen.getByText('Age Verification')).toBeInTheDocument();
  });
});
