import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SocialProof from '../components/SocialProof';

describe('SocialProof', () => {
  it('renders testimonial quote and author', () => {
    render(<SocialProof />);
    expect(screen.getByText(/I clipped a 2-hour podcast at 2am\./i)).toBeInTheDocument();
    expect(screen.getByText(/Woke up to 230k views on a Short I didn't even edit\./i)).toBeInTheDocument();
    expect(screen.getByText(/— Early tester/i)).toBeInTheDocument();
  });
});
