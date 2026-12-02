'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  FastForward,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
  Terminal,
} from 'lucide-react';
import {
  LoopConfig,
  PresentationScale,
  SimulationResult,
  simulateComparison,
} from '@/engine';

interface CompareLoopsViewProps {
  config: LoopConfig;
  scale: PresentationScale;
  onApplySpecialDemo: () => void;
}

export const CompareLoopsView: React.FC<CompareLoopsViewProps> = ({
  config,
  scale,
  onApplySpecialDemo,
}) => {
  const comparison = useMemo(() => simulateComparison(config), [config]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Reset step when config changes
  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [config]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= comparison.maxSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, comparison.maxSteps - 1));
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, comparison.maxSteps]);

  const cards: { title: string; badge: string; sim: SimulationResult }[] = [
    { title: 'for Loop', badge: 'Pre-Test', sim: comparison.forSim },
    { title: 'while Loop', badge: 'Pre-Test', sim: comparison.whileSim },
    { title: 'do-while Loop', badge: 'Post-Test', sim: comparison.doWhileSim },
  ];

  const codeSize = scale === 'projector' ? 'text-sm leading-6' : 'text-xs leading-5';

  return (
    <div className="space-y-3" data-testid="compare-loops-view">
      {/* Shared Controls + Special Demo Banner */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={stepIdx <= 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 disabled:opacity-40 text-slate-800 dark:text-slate-100"
          >
            <SkipBack className="w-3.5 h-3.5" />
            <span>Previous Step</span>
          </button>

          <button
            type="button"
            disabled={stepIdx >= comparison.maxSteps - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(comparison.maxSteps - 1, p + 1));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white"
          >
            <span>Next Step</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (stepIdx >= comparison.maxSteps - 1) setStepIdx(0);
              setIsPlaying((p) => !p);
            }}
            className={`inline-flex items-center justify-center gap-1.5 min-w-[108px] px-2.5 py-1.5 rounded-lg text-xs font-bold ${
              isPlaying
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 dark:bg-indigo-500 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Auto Run'}</span>
          </button>

          <button
            type="button"
            disabled={stepIdx >= comparison.maxSteps - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(comparison.maxSteps - 1);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 disabled:opacity-40 text-slate-800 dark:text-slate-100"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Skip to End</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <span className="min-w-[100px] text-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono font-bold tabular-nums text-slate-800 dark:text-slate-100">
            Step {stepIdx + 1} / {comparison.maxSteps}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            onApplySpecialDemo();
            setStepIdx(0);
            setIsPlaying(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-sm transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Special Demo: Start = 6, Condition i &lt;= 5</span>
        </button>
      </div>

      {/* 3 Synchronized Loop Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {cards.map(({ title, badge, sim }) => {
          const clamped = Math.min(stepIdx, sim.steps.length - 1);
          const step = sim.steps[clamped];
          const span = step.subHighlight;

          return (
            <div
              key={sim.loopType}
              data-testid={`compare-card-${sim.loopType}`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col overflow-hidden"
            >
              {/* Card Header */}
              <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{title}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    {badge}
                  </span>
                </div>
                <span
                  data-testid={`compare-iterations-${sim.loopType}`}
                  className="text-xs font-mono font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums"
                >
                  Iterations: {step.iterationCount}
                </span>
              </div>

              {/* Code Preview */}
              <div className={`p-3 font-mono bg-slate-50/40 dark:bg-slate-950/40 h-[225px] overflow-auto ${codeSize}`}>
                {sim.code.lines.map((line) => {
                  const active = span && span.line === line.lineNumber;
                  return (
                    <div
                      key={line.lineNumber}
                      className={`px-1.5 rounded flex ${
                        active ? 'bg-indigo-100/80 dark:bg-indigo-950/50' : ''
                      }`}
                    >
                      <span className="w-5 text-right pr-2 text-slate-400 select-none text-[10px]">
                        {line.lineNumber}
                      </span>
                      <pre className="m-0 whitespace-pre text-slate-800 dark:text-slate-200">
                        {active ? (
                          <>
                            {line.text.slice(0, span.startCol)}
                            <mark className="rounded px-0.5 bg-amber-200 dark:bg-amber-500/40 text-slate-950 dark:text-white font-bold">
                              {line.text.slice(span.startCol, span.endCol)}
                            </mark>
                            {line.text.slice(span.endCol)}
                          </>
                        ) : (
                          line.text
                        )}
                      </pre>
                    </div>
                  );
                })}
              </div>

              {/* Live Operation & Condition */}
              <div className="px-3 py-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 h-[106px]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-700 dark:text-indigo-300">
                    {step.operationLabel}
                  </span>
                  <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                    {step.outerVar} = {step.outerCurr ?? '—'}
                  </span>
                </div>
                <div className="text-[11px] font-mono flex items-center gap-1.5 h-5">
                  {step.conditionEval ? (
                    <>
                      <span>{step.conditionEval.substitutedExpression}</span>
                      {step.conditionEval.result ? (
                        <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> TRUE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-rose-600 dark:text-rose-400 font-bold">
                          <XCircle className="w-3.5 h-3.5" /> FALSE
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                  {step.explanation}
                </p>
              </div>

              {/* Mini Terminal */}
              <div className="bg-slate-950 text-emerald-300 p-2.5 font-mono text-xs h-[110px] overflow-auto border-t border-slate-800">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Terminal className="w-3 h-3" /> Output
                  </span>
                  <span>
                    Total: {sim.totalIterations} iter{sim.totalIterations === 1 ? '' : 's'}
                  </span>
                </div>
                <pre data-testid={`compare-output-${sim.loopType}`} className="m-0 whitespace-pre">
                  {step.cumulativeOutput || '(no output)'}
                </pre>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
