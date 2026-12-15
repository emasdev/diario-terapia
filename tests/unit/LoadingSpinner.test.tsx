import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from '@presentation/components/ui/LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders with default size', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  it('renders with small size', () => {
    render(<LoadingSpinner size="sm" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  it('renders with large size', () => {
    render(<LoadingSpinner size="lg" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  it('has accessible name for screen readers', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByLabelText(/cargando/i);
    expect(spinner).toBeInTheDocument();
  });

  it('hides text content from screen readers', () => {
    render(<LoadingSpinner />);
    const srOnly = screen.getByText(/cargando/i);
    // CSS modules add prefix to class names
    expect(srOnly.className).toMatch(/srOnly/);
  });
});