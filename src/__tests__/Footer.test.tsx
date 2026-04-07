import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';

describe('Footer', () => {
  it('renders micro-offer text', () => {
    render(<Footer />);
    expect(screen.getByText(/No editing\. No timeline\. Just the first-mover advantage\./i)).toBeInTheDocument();
  });
});
