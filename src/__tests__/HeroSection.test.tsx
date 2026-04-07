import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import HeroSection from '../components/HeroSection';

describe('HeroSection', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders headline and subheadline', () => {
    render(<HeroSection />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(/You already know which video will hit/i);
    expect(screen.getByText(/ClipRush AI turns any long video into a hook-driven/i)).toBeInTheDocument();
  });

  it('renders URL input and CTA button', () => {
    render(<HeroSection />);
    expect(screen.getByPlaceholderText(/paste youtube link/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Paste YouTube link → Activate Auto-Shorts/i })).toBeInTheDocument();
  });

  it('shows error message for invalid URL', () => {
    render(<HeroSection />);
    const input = screen.getByPlaceholderText(/paste youtube link/i);
    const button = screen.getByRole('button', { name: /Paste YouTube link → Activate Auto-Shorts/i });

    fireEvent.change(input, { target: { value: 'invalid-url' } });
    fireEvent.click(button);

    expect(screen.getByText(/Please enter a valid YouTube URL/i)).toBeInTheDocument();
  });

  it('submits valid YouTube URL and shows success', async () => {
    render(<HeroSection />);
    const input = screen.getByPlaceholderText(/paste youtube link/i);
    const button = screen.getByRole('button', { name: /Paste YouTube link → Activate Auto-Shorts/i });

    fireEvent.change(input, { target: { value: 'https://www.youtube.com/watch?v=12345678901' } });
    fireEvent.click(button);

    // Processing should appear immediately
    expect(screen.getByText(/Processing your video.../i)).toBeInTheDocument();

    // Fast-forward timers to simulate processing completion (8 seconds)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(8000);
    });

    // After processing time, success shown
    expect(screen.getByText(/Ready to post!/i)).toBeInTheDocument();
  });

  it('renders timeline with all five steps', () => {
    render(<HeroSection />);
    expect(screen.getByText(/Transcript scan/i)).toBeInTheDocument();
    expect(screen.getByText(/Hook generated/i)).toBeInTheDocument();
    expect(screen.getByText(/Story compressed/i)).toBeInTheDocument();
    expect(screen.getByText(/Captions \+ zoom/i)).toBeInTheDocument();
    expect(screen.getByText(/Ready to post/i)).toBeInTheDocument();
  });

  it('timeline progresses through steps automatically', async () => {
    render(<HeroSection />);

    const step1 = screen.getByText(/Transcript scan/i);
    const step2 = screen.getByText(/Hook generated/i);
    const step3 = screen.getByText(/Story compressed/i);
    const step4 = screen.getByText(/Captions \+ zoom/i);
    const step5 = screen.getByText(/Ready to post/i);

    // Initially step1 is active (highlighted)
    expect(step1).toHaveClass('active');
    expect(step2).not.toHaveClass('active');

    // Advance timer to next step
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(step1).not.toHaveClass('active');
    expect(step2).toHaveClass('active');

    // Continue advancing
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(step2).not.toHaveClass('active');
    expect(step3).toHaveClass('active');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(step3).not.toHaveClass('active');
    expect(step4).toHaveClass('active');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(step4).not.toHaveClass('active');
    expect(step5).toHaveClass('active');
  });
});
