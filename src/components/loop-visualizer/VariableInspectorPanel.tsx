'use client';

import React from 'react';
import { Cpu, AlertTriangle, Info, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';
import { ExecutionStep, LoopType, PresentationScale, ValidationResult } from '@/engine';

interface VariableInspectorPanelProps {
  loopType: LoopType;
  step: ExecutionStep | null;
  validation: ValidationResult;
  scale: PresentationScale;
}

export const VariableInspectorPanel: React.FC<VariableInspectorPanelProps> = ({
  loopType,
  step,
  validation,
  scale,
}) => {
  const isNested = loopType === 'nested-for';
  const cond = step?.conditionEval ?? null;

  const statusBadge = () => {
    const status = step?.status ?? 'ready';
    if (status === 'completed') {
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
    }
    if (status === 'halted') {
      return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-800';
    }
    if (status === 'running') {
      return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
    }
    return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  };

  const activeNotice =
    step?.notice ??
    (validation.warnings.length > 0
      ? {
          type: validation.infiniteLoopRisk ? ('warning' as const) : ('info' as const),
          text: validation.warnings[0].message,
        }
      : null);

  const explanationSize =
    scale === 'projector' ? 'text-sm leading-6' : scale === 'large' ? 'text-[13px] leading-5' : 'text-xs leading-5';

  return (
    <div className="lg:col-span-4 lg:h-[410px] h-[380px] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100 truncate">
            State &amp; Condition Inspector
          </h2>
        </div>
        <span
          className={`min-w-[80px] text-center text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border shrink-0 ${statusBadge()}`}
        >
          {step?.status ?? 'ready'}
        </span>
      </div>

      {/* Body (Fixed-height slots for Zero CLS) */}
      <div className="flex-1 p-3 flex flex-col justify-between gap-2.5 overflow-y-auto">
        {/* Operation Banner */}
        <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 h-9 shrink-0">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">
            Operation
          </span>
          <span
            data-testid="operation-label"
            className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 truncate"
          >
            {step?.operationLabel ?? 'Ready'}
          </span>
        </div>

        {/* Variable Memory Cards (Fixed Height) */}
        {isNested ? (
          <div className="grid grid-cols-2 gap-2 h-[74px] shrink-0">
            <div className="rounded-lg border border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/40 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                <span>Outer ({step?.outerVar ?? 'i'})</span>
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Prev: {step?.outerPrev ?? '—'}
                </span>
              </div>
              <div className="text-xl font-mono font-black text-indigo-900 dark:text-white tabular-nums">
                {step?.outerCurr ?? '—'}
              </div>
            </div>

            <div className="rounded-lg border border-teal-200 dark:border-teal-900 bg-teal-50/60 dark:bg-teal-950/40 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] font-bold text-teal-700 dark:text-teal-300">
                <span>Inner ({step?.innerVar ?? 'j'})</span>
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Prev: {step?.innerPrev ?? '—'}
                </span>
              </div>
              <div className="text-xl font-mono font-black text-teal-900 dark:text-white tabular-nums">
                {step?.innerCurr ?? '—'}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 h-[74px] shrink-0">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                Prev ({step?.outerVar ?? 'i'})
              </span>
              <span className="text-xl font-mono font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                {step?.outerPrev ?? '—'}
              </span>
            </div>
            <div className="rounded-lg border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/40 p-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
                Curr ({step?.outerVar ?? 'i'})
              </span>
              <span
                data-testid="current-var-value"
                className="text-xl font-mono font-black text-indigo-900 dark:text-white tabular-nums"
              >
                {step?.outerCurr ?? '—'}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                Iterations
              </span>
              <span
                data-testid="iteration-count"
                className="text-xl font-mono font-black text-emerald-700 dark:text-emerald-400 tabular-nums"
              >
                {step?.iterationCount ?? 0}
              </span>
            </div>
          </div>
        )}

        {/* Permanent 3-Column Condition Check Box (Reserved Height: Zero CLS) */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 shrink-0">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Condition Check {cond ? `(${cond.scope === 'inner' ? 'Inner' : 'Outer'})` : '(Idle)'}
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-[52px]">
            <div className="rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1 flex flex-col justify-between">
              <span className="text-[9px] font-bold text-slate-400 uppercase">1. Value</span>
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100 truncate">
                {cond ? `${cond.variableName} = ${cond.variableValue}` : '—'}
              </span>
            </div>
            <div className="rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1 flex flex-col justify-between">
              <span className="text-[9px] font-bold text-slate-400 uppercase">2. Substitute</span>
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100 truncate">
                {cond ? cond.substitutedExpression : '—'}
              </span>
            </div>
            <div className="rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1 flex flex-col justify-between">
              <span className="text-[9px] font-bold text-slate-400 uppercase">3. True / False?</span>
              <div className="flex items-center">
                {cond ? (
                  cond.result ? (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      TRUE
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-700 dark:text-rose-400">
                      <XCircle className="w-3.5 h-3.5" />
                      FALSE
                    </span>
                  )
                ) : (
                  <span className="text-xs font-mono font-bold text-slate-400">—</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Plain-English Classroom Explanation */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 flex-1 min-h-[68px] overflow-y-auto">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
            Classroom Explanation
          </div>
          <p className={`text-slate-700 dark:text-slate-200 ${explanationSize}`}>
            {step?.explanation ?? 'Configure loop parameters and step through execution.'}
          </p>
        </div>

        {/* Reserved Inline Educational Notice Slot (Fixed Min-Height: Zero CLS) */}
        <div className="min-h-[38px] flex items-center shrink-0">
          {activeNotice ? (
            <div
              className={`w-full rounded-lg px-2.5 py-1.5 text-[11px] font-semibold flex items-center gap-2 border ${
                activeNotice.type === 'danger'
                  ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-800'
                  : activeNotice.type === 'warning'
                  ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800'
                  : 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200 border-sky-200 dark:border-sky-800'
              }`}
            >
              {activeNotice.type === 'danger' ? (
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              ) : activeNotice.type === 'warning' ? (
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Info className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="line-clamp-2">{activeNotice.text}</span>
            </div>
          ) : (
            <div className="w-full rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800">
              No safety warnings — loop terminates cleanly.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
