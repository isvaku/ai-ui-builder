import { render, screen, fireEvent, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ShowcaseCard } from './ShowcaseCard';

vi.mock('./PreviewRenderer', () => ({
  PreviewRenderer: () => null,
}));

const fakeItem = {
  id: 'test-id',
  title: 'My showcase card',
  generatedCode: 'function GeneratedPage() { return null; }',
};

describe('ShowcaseCard', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('does not show "Preview unavailable" before the timeout elapses', () => {
    render(<ShowcaseCard item={fakeItem} onSelect={vi.fn()} />);
    fireEvent.mouseEnter(screen.getByRole('button'));
    expect(screen.queryByText('Preview unavailable')).toBeNull();
  });

  it('shows "Preview unavailable" after the 8-second fallback timeout', async () => {
    render(<ShowcaseCard item={fakeItem} onSelect={vi.fn()} />);
    fireEvent.mouseEnter(screen.getByRole('button'));
    await act(async () => { vi.advanceTimersByTime(8000); });
    expect(screen.getByText('Preview unavailable')).toBeDefined();
  });
});
