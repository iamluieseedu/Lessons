'use client';

import React from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  FastForward,
  RotateCcw,
  BookOpen,
  Rocket,
  Gauge,
} from 'lucide-react';
import { AnatomyPart, LoopType } from '@/engine';

interface ExecutionControlsProps {
  currentStepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speedSeconds: number;
  disabled: boolean;
  showAnatomy: boolean;
  activeAnatomy: AnatomyPart;
  loopType: LoopType;
  onStartExecution: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onTogglePlay: () => void;
  onSkipToEnd: () => void;
  onReset: () => void;
  onChangeSpeed: (sec: number) => void;
  onToggleAnatomy: () => void;
  onSelectAnatomy: (part: AnatomyPart) => void;
}

const ANATOMY_ITEMS: {
  id: Exclude<AnatomyPart, null>;
  label: string;
  chipClass: string;
  desc: Record<LoopType, string>;
}[] = [
  {
    id: 'init',
    label: 'Initialization',
    chipClass:
      'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-700',
    desc: {
      for: 'Runs ONCE before the loop starts. Declares and sets the starting value of the counter inside the for header.',
      while: 'Placed BEFORE the while statement. Runs ONCE to give the loop variable its initial value.',
      'do-while': 'Placed BEFORE the do block. Runs ONCE before entering the body.',
      'nested-for': 'Outer init runs ONCE at the start; Inner init RESETS back to its starting value on every outer pass.',
    },
  },
  {
    id: 'condition',
    label: 'Condition',
    chipClass:
      'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700',
    desc: {
      for: 'Pre-test boolean expression checked BEFORE every iteration. If FALSE, the loop terminates immediately.',
      while: 'Pre-test boolean expression checked BEFORE every iteration. If initially FALSE, body runs 0 times.',
      'do-while': 'Post-test boolean expression checked AFTER the body and update. Guarantees at least 1 execution.',
      'nested-for': 'Outer condition gates each row; Inner condition gates each column within the current row.',
    },
  },
  {
    id: 'body',
    label: 'Loop Body',
    chipClass:
      'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-700',
    desc: {
      for: 'Statements inside { ... } that execute whenever the condition evaluates to TRUE.',
      while: 'Statements inside { ... } executed each time the while condition is TRUE.',
      'do-while': 'Statements inside do { ... } — always executed at least once before the condition is tested.',
      'nested-for': 'Inner printf() executes for every (i, j) pair; outer printf("\\n") runs once after each inner loop finishes.',
    },
  },
  {
    id: 'update',
    label: 'Update',
    chipClass:
      'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700',
    desc: {
      for: 'Runs at the end of each pass AFTER the body, modifying the counter before re-testing the condition.',
      while: 'Written manually inside the loop body. Forgetting it causes an infinite loop!',
      'do-while': 'Written inside the do block before the closing while(...) check.',
      'nested-for': 'Inner update advances j inside a row; Outer update advances i only after the inner loop exits.',
    },
  },
];

export const ExecutionControls: React.FC<ExecutionControlsProps> = ({
  currentStepIndex,
  totalSteps,
  isPlaying,
  speedSeconds,
  disabled,
  showAnatomy,
  activeAnatomy,
  loopType,
  onStartExecution,
  onPrevStep,
  onNextStep,
  onTogglePlay,
  onSkipToEnd,
  onReset,
  onChangeSpeed,
  onToggleAnatomy,
  onSelectAnatomy,
}) => {
  const atStart = currentStepIndex <= 0;
  const atEnd = currentStepIndex >= totalSteps - 1;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
      <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Playback Buttons (fixed min-widths for zero CLS) */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={disabled}
            onClick={onStartExecution}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition shadow-sm"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>Start Execution</span>
          </button>

          <button
            type="button"
            disabled={disabled || atStart}
            onClick={onPrevStep}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-800 dark:text-slate-100 transition"
            title="Previous Step (Left Arrow)"
          >
            <SkipBack className="w-3.5 h-3.5" />
            <span>Previous Step</span>
          </button>

          <button
            type="button"
            disabled={disabled || atEnd}
            onClick={onNextStep}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white transition shadow-sm"
            title="Next Step (Right Arrow)"
          >
            <span>Next Step</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {/* Fixed min-w to prevent horizontal shift between Auto Run and Pause */}
          <button
            type="button"
            disabled={disabled}
            onClick={onTogglePlay}
            className={`inline-flex items-center justify-center gap-1.5 min-w-[108px] px-2.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm disabled:opacity-40 ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                : 'bg-slate-900 dark:bg-indigo-500 hover:bg-slate-800 dark:hover:bg-indigo-400 text-white'
            }`}
            title="Auto Run / Pause (Space)"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Auto Run'}</span>
          </button>

          <button
            type="button"
            disabled={disabled || atEnd}
            onClick={onSkipToEnd}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-800 dark:text-slate-100 transition"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Skip to End</span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={onReset}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 dark:hover:text-rose-300 disabled:opacity-40 text-slate-700 dark:text-slate-300 transition"
            title="Reset (R)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Right: Step Counter + Speed Slider + Anatomy Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="min-w-[106px] text-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold tabular-nums text-slate-800 dark:text-slate-100"
            data-testid="step-counter"
          >
            Step {Math.min(currentStepIndex + 1, Math.max(totalSteps, 1))} / {Math.max(totalSteps, 1)}
          </div>

          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <label htmlFor="speed-slider" className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">
              Speed:
            </label>
            <input
              id="speed-slider"
              type="range"
              min={0.15}
              max={1.8}
              step={0.05}
              value={speedSeconds}
              onChange={(e) => onChangeSpeed(parseFloat(e.target.value))}
              className="w-24 accent-indigo-600 cursor-pointer"
            />
            <span className="w-10 text-right text-[11px] font-mono font-bold tabular-nums text-slate-700 dark:text-slate-300">
              {speedSeconds.toFixed(2)}s
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleAnatomy}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
              showAnatomy
                ? 'bg-violet-600 text-white border-violet-600'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            aria-expanded={showAnatomy}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Syntax Anatomy</span>
          </button>
        </div>
      </div>

      {/* Interactive Syntax Anatomy Drawer */}
      {showAnatomy && (
        <div className="px-3 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Inspect Part:
            </span>
            {ANATOMY_ITEMS.map((item) => {
              const selected = activeAnatomy === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectAnatomy(selected ? null : item.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border transition ${item.chipClass} ${
                    selected ? 'ring-2 ring-offset-1 ring-indigo-500 dark:ring-offset-slate-900 scale-[1.02]' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {activeAnatomy && (
              <button
                type="button"
                onClick={() => onSelectAnatomy(null)}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline ml-1"
              >
                Clear highlight
              </button>
            )}
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed min-h-[20px]">
            {activeAnatomy
              ? ANATOMY_ITEMS.find((i) => i.id === activeAnatomy)?.desc[loopType]
              : 'Click any color-coded chip above to highlight its matching C sub-expression and flowchart block.'}
          </p>
        </div>
      )}
    </div>
  );
};
