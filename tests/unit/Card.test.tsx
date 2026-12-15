import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from '@presentation/components/ui/Card';

describe('Card', () => {
  it('renders children correctly', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText(/card content/i)).toBeInTheDocument();
  });

  it('renders with default variant', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText(/content/i).closest('div');
    expect(card.className).toMatch(/card/);
    expect(card.className).toMatch(/default/);
  });

  it('renders with elevated variant', () => {
    render(<Card variant="elevated">Elevated content</Card>);
    const card = screen.getByText(/elevated content/i).closest('div');
    expect(card.className).toMatch(/card/);
    expect(card.className).toMatch(/elevated/);
  });

  it('renders with custom className', () => {
    render(<Card className="custom-class">Content</Card>);
    const card = screen.getByText(/content/i).closest('div');
    expect(card.className).toMatch(/custom-class/);
  });
});