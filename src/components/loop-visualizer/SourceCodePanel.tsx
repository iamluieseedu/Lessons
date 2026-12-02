'use client';

import React, { useEffect, useRef } from 'react';
import { Code2 } from 'lucide-react';
import {
  AnatomyPart,
  ExecutionStep,
  GeneratedCode,
  HighlightKind,
  PresentationScale,
  SubExpressionHighlight,
} from '@/engine';

interface SourceCodePanelProps {
  code: GeneratedCode;
  step: ExecutionStep | null;
  activeAnatomy: AnatomyPart;
  scale: PresentationScale;
}

const HIGHLIGHT_STYLES: Record<HighlightKind, string> = {
  start: 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white ring-1 ring-slate-400',
  init: 'bg-purple-200 text-purple-950 dark:bg-purple-500/35 dark:text-purple-100 ring-1 ring-purple-500',
  'condition-true': 'bg-emerald-200 text-emerald-950 dark:bg-emerald-500/35 dark:text-emerald-100 ring-1 ring-emerald-500',
  'condition-false': 'bg-rose-200 text-rose-950 dark:bg-rose-500/35 dark:text-rose-100 ring-1 ring-rose-500',
  body: 'bg-sky-200 text-sky-950 dark:bg-sky-500/35 dark:text-sky-100 ring-1 ring-sky-500',
  update: 'bg-amber-200 text-amber-950 dark:bg-amber-500/35 dark:text-amber-100 ring-1 ring-amber-500',
  end: 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white ring-1 ring-slate-400',
  error: 'bg-rose-300 text-rose-950 dark:bg-rose-600/50 dark:text-white ring-2 ring-rose-500',
};

const C_TOKEN_REGEX =
  /(\#include\b|<stdio\.h>|"(?:\\.|[^"])*"|\b(?:int|void|for|while|do|return|printf)\b|\b\d+\b)/g;

function renderSyntaxTokens(text: string): React.ReactNode {
  if (!text) return null;
  const parts = text.split(C_TOKEN_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('#include')) {
      return (
        <span key={idx} className="text-fuchsia-600 dark:text-fuchsia-400 font-semibold">
          {part}
        </span>
      );
    }
    if (part === '<stdio.h>' || part.startsWith('"')) {
      return (
        <span key={idx} className="text-emerald-700 dark:text-emerald-300">
          {part}
        </span>
      );
    }
    if (/^(int|void|for|while|do|return)$/.test(part)) {
      return (
        <span key={idx} className="text-indigo-700 dark:text-indigo-300 font-semibold">
          {part}
        </span>
      );
    }
    if (part === 'printf') {
      return (
        <span key={idx} className="text-sky-700 dark:text-sky-300 font-semibold">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={idx} className="text-amber-700 dark:text-amber-300">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function getAnatomySpans(code: GeneratedCode, part: AnatomyPart): SubExpressionHighlight[] {
  if (!part) return [];
  switch (part) {
    case 'init':
      return [code.spans.init, ...(code.spans.innerInit ? [code.spans.innerInit] : [])];
    case 'condition':
      return [code.spans.condition, ...(code.spans.innerCondition ? [code.spans.innerCondition] : [])];
    case 'update':
      return [code.spans.update, ...(code.spans.innerUpdate ? [code.spans.innerUpdate] : [])];
    case 'body':
      return [code.spans.body, ...(code.spans.newline ? [code.spans.newline] : [])];
  }
}

export const SourceCodePanel: React.FC<SourceCodePanelProps> = ({
  code,
  step,
  activeAnatomy,
  scale,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const anatomySpans = getAnatomySpans(code, activeAnatomy);
  const activeHighlight = anatomySpans.length > 0 ? null : step?.subHighlight ?? null;
  const activeLineNumber = activeHighlight?.line ?? step?.activeLine ?? null;

  // Strictly internal container scrollTop adjustment — NEVER calls scrollIntoView()
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || activeLineNumber === null) return;
    const rowHeight = scale === 'projector' ? 36 : scale === 'large' ? 30 : 26;
    const targetTop = Math.max(0, (activeLineNumber - 1) * rowHeight - container.clientHeight / 2 + rowHeight);
    if (Math.abs(container.scrollTop - targetTop) > rowHeight * 2) {
      container.scrollTop = targetTop;
    }
  }, [activeLineNumber, scale]);

  const textSizeClass =
    scale === 'projector' ? 'text-base leading-8' : scale === 'large' ? 'text-sm leading-7' : 'text-xs leading-6';

  return (
    <div className="lg:col-span-4 lg:h-[410px] h-[340px] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Panel Header */}
      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            C Source Code
          </h2>
        </div>
        <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
          main.c
        </span>
      </div>

      {/* Code Viewport */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-auto p-3 font-mono bg-slate-50/40 dark:bg-slate-950/40"
        data-testid="source-code-panel"
      >
        <div className="space-y-0.5 min-w-max">
          {code.lines.map((line) => {
            const lineAnatomy = anatomySpans.find((s) => s.line === line.lineNumber);
            const span = lineAnatomy ?? (activeHighlight && activeHighlight.line === line.lineNumber ? activeHighlight : null);
            const isActiveRow = span !== null || (activeAnatomy === null && activeLineNumber === line.lineNumber);

            return (
              <div
                key={line.lineNumber}
                className={`flex items-center rounded-md px-2 transition-colors ${textSizeClass} ${
                  isActiveRow
                    ? 'bg-indigo-50/90 dark:bg-indigo-950/40 border-l-2 border-indigo-500'
                    : 'border-l-2 border-transparent'
                }`}
              >
                <span className="w-7 text-right pr-3 select-none text-slate-400 dark:text-slate-600 text-[11px] tabular-nums shrink-0">
                  {line.lineNumber}
                </span>
                <pre className="m-0 whitespace-pre text-slate-800 dark:text-slate-200">
                  {span ? (
                    <>
                      {renderSyntaxTokens(line.text.slice(0, span.startCol))}
                      <mark
                        data-testid="active-subexpression"
                        data-highlight-kind={span.kind}
                        className={`rounded px-1 py-0.5 font-bold transition-colors ${HIGHLIGHT_STYLES[span.kind]}`}
                      >
                        {line.text.slice(span.startCol, span.endCol)}
                      </mark>
                      {renderSyntaxTokens(line.text.slice(span.endCol))}
                    </>
                  ) : (
                    renderSyntaxTokens(line.text)
                  )}
                </pre>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend Footer (fixed height) */}
      <div className="px-3 py-1.5 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-slate-600 dark:text-slate-400 shrink-0">
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-purple-500" />
          Init
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Cond True
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          Cond False
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-sky-500" />
          Body
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          Update
        </span>
      </div>
    </div>
  );
};
