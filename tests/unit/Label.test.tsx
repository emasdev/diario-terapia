import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Label } from '@presentation/components/ui/Label';

describe('Label', () => {
  it('renders children correctly', () => {
    render(<Label>Label text</Label>);
    expect(screen.getByText(/label text/i)).toBeInTheDocument();
  });

  it('renders required indicator when required is true', () => {
    render(<Label required>Required label</Label>);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('hides required indicator from assistive technologies', () => {
    render(<Label required>Required label</Label>);
    const requiredSpan = screen.getByText('*');
    expect(requiredSpan).toHaveAttribute('aria-hidden', 'true');
  });

  it('does not render required indicator when required is false', () => {
    render(<Label>Normal label</Label>);
    expect(screen.queryByText('*')).not.toBeInTheDocument();
  });

  it('accepts custom className', () => {
    render(<Label className="custom-class">Label</Label>);
    expect(screen.getByText(/label/i)).toHaveClass('custom-class');
  });
});