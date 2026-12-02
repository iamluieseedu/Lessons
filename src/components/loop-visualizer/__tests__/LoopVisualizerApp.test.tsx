import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { LoopVisualizerApp } from '../LoopVisualizerApp';

describe('LoopVisualizerApp UI Integration', () => {
  let scrollIntoViewSpy: ReturnType<typeof vi.fn<(arg?: boolean | ScrollIntoViewOptions) => void>>;

  beforeEach(() => {
    scrollIntoViewSpy = vi.fn<(arg?: boolean | ScrollIntoViewOptions) => void>();
    Element.prototype.scrollIntoView = scrollIntoViewSpy;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('steps forward, restores state on Previous Step, resets, and NEVER calls scrollIntoView', () => {
    render(<LoopVisualizerApp />);

    expect(screen.getByTestId('step-counter')).toHaveTextContent('Step 1 /');

    const nextBtn = screen.getByRole('button', { name: /Next Step/i });
    const prevBtn = screen.getByRole('button', { name: /Previous Step/i });
    const resetBtn = screen.getByRole('button', { name: /Reset/i });

    // Step 1 -> 2 (Initialization: int i = 1)
    fireEvent.click(nextBtn);
    expect(screen.getByTestId('step-counter')).toHaveTextContent('Step 2 /');
    expect(screen.getByTestId('active-subexpression')).toHaveTextContent('int i = 1');

    // Step 2 -> 3 (Condition: i <= 5)
    fireEvent.click(nextBtn);
    expect(screen.getByTestId('step-counter')).toHaveTextContent('Step 3 /');
    expect(screen.getByTestId('active-subexpression')).toHaveTextContent('i <= 5');

    // Previous Step restores Step 2
    fireEvent.click(prevBtn);
    expect(screen.getByTestId('step-counter')).toHaveTextContent('Step 2 /');
    expect(screen.getByTestId('active-subexpression')).toHaveTextContent('int i = 1');

    // Reset returns to Step 1
    fireEvent.click(resetBtn);
    expect(screen.getByTestId('step-counter')).toHaveTextContent('Step 1 /');

    // Zero calls to Element.prototype.scrollIntoView!
    expect(scrollIntoViewSpy).not.toHaveBeenCalled();
  });

  it('supports Auto Run and Pause toggle cleanly', () => {
    vi.useFakeTimers();
    render(<LoopVisualizerApp />);

    const autoBtn = screen.getByRole('button', { name: /Auto Run/i });
    fireEvent.click(autoBtn);

    expect(screen.getByRole('button', { name: /Pause/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByTestId('step-counter')).toHaveTextContent('Step 2 /');

    fireEvent.click(screen.getByRole('button', { name: /Pause/i }));
    expect(screen.getByRole('button', { name: /Auto Run/i })).toBeInTheDocument();
  });

  it('switches to Nested Loop (i, j) and renders 8 dynamic Transition Table columns', () => {
    render(<LoopVisualizerApp />);

    fireEvent.click(screen.getByRole('tab', { name: /Nested/i }));

    const table = screen.getByTestId('transition-table-panel');
    expect(table).toHaveTextContent('i = 1');
    expect(table).toHaveTextContent('Outer T/F?');
    expect(table).toHaveTextContent('j = 1');
    expect(table).toHaveTextContent('Inner T/F?');
    expect(table).toHaveTextContent('j++');
    expect(table).toHaveTextContent('i++');
  });

  it('runs Compare Loops Special Demo proving 0 vs 0 vs 1 iterations (output 6)', () => {
    render(<LoopVisualizerApp />);

    fireEvent.click(screen.getByRole('tab', { name: /Compare/i }));
    fireEvent.click(screen.getByRole('button', { name: /Special Demo: Start = 6/i }));
    fireEvent.click(screen.getByRole('button', { name: /Skip to End/i }));

    expect(screen.getByTestId('compare-iterations-for')).toHaveTextContent('Iterations: 0');
    expect(screen.getByTestId('compare-iterations-while')).toHaveTextContent('Iterations: 0');
    expect(screen.getByTestId('compare-iterations-do-while')).toHaveTextContent('Iterations: 1');
    expect(screen.getByTestId('compare-output-do-while')).toHaveTextContent('6');
  });
});
