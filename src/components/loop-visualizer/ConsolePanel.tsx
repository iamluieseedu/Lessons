'use client';

import React, { useEffect, useRef } from 'react';
import { Terminal, CheckCircle2, AlertOctagon, Clock } from 'lucide-react';
import { ExecutionStep, PresentationScale } from '@/engine';

interface ConsolePanelProps {
  step: ExecutionStep | null;
  scale: PresentationScale;
}

export const ConsolePanel: React.FC<ConsolePanelProps> = ({ step, scale }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const output = step?.cumulativeOutput ?? '';

  // Strictly internal scrollTop — NEVER calls scrollIntoView()
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [output]);

  const fontSize =
    scale === 'projector' ? 'text-base leading-7' : scale === 'large' ? 'text-sm leading-6' : 'text-xs leading-5';

  const status = step?.status ?? 'ready';

  return (
    <div className="lg:col-span-5 lg:h-[260px] h-[240px] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 shadow-sm overflow-hidden">
      {/* Terminal Header */}
      <div className="px-3.5 py-2 border-b border-slate-800 bg-slate-900 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
            Live Terminal Console
          </h2>
        </div>
        <span className="text-[11px] font-mono text-slate-400">stdout</span>
      </div>

      {/* Output Area */}
      <div
        ref={scrollRef}
        className={`flex-1 overflow-auto p-3 font-mono ${fontSize}`}
        data-testid="console-output"
      >
        <div className="text-slate-500 text-[11px] mb-1.5 select-none">$ gcc main.c -o loop &amp;&amp; ./loop</div>
        {output ? (
          <pre className="m-0 whitespace-pre text-emerald-300 font-semibold">{output}</pre>
        ) : (
          <span className="text-slate-600 italic text-xs">(No output printed yet)</span>
        )}
      </div>

      {/* Reserved Fixed-Height Exit Status Footer (Zero CLS) */}
      <div className="px-3.5 h-8 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-[11px] font-mono shrink-0">
        {status === 'completed' ? (
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Process exited with code 0
          </span>
        ) : status === 'halted' ? (
          <span className="inline-flex items-center gap-1.5 text-rose-400 font-bold">
            <AlertOctagon className="w-3.5 h-3.5" />
            Halted by Safety Guard (code 1)
          </span>
        ) : status === 'running' ? (
          <span className="inline-flex items-center gap-1.5 text-sky-400 font-semibold">
            <Clock className="w-3.5 h-3.5" />
            Executing…
          </span>
        ) : (
          <span className="text-slate-500">Ready to execute</span>
        )}

        <span className="text-slate-400 tabular-nums">
          Chars: {output.length}
        </span>
      </div>
    </div>
  );
};
