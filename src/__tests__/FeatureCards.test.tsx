import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FeatureCards from '../components/FeatureCards';

describe('FeatureCards', () => {
  it('renders three feature cards', () => {
    render(<FeatureCards />);
    const cards = screen.getAllByRole('heading', { level: 3 });
    expect(cards).toHaveLength(3);
  });

  it('displays Hook Intro card with correct text', () => {
    render(<FeatureCards />);
    expect(screen.getByText('Hook Intro')).toBeInTheDocument();
    expect(screen.getByText('1–3s retention bait, generated before the clip')).toBeInTheDocument();
  });

  it('displays Story Compression card with correct text', () => {
    render(<FeatureCards />);
    expect(screen.getByText('Story Compression')).toBeInTheDocument();
    expect(screen.getByText('Setup → Conflict → Payoff (no dead air)')).toBeInTheDocument();
  });

  it('displays One-click translation card with correct text', () => {
    render(<FeatureCards />);
    expect(screen.getByText('One-click translation')).toBeInTheDocument();
    expect(screen.getByText('English, French, Arabic with styled captions')).toBeInTheDocument();
  });

  it('applies grid layout to container', () => {
    render(<FeatureCards />);
    const container = screen.getByTestId('feature-cards-grid');
    expect(container).toHaveClass('grid', 'grid-cols-1', 'md:grid-cols-3', 'gap-8');
  });
});
