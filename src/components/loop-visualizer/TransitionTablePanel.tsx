'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Table2, Plus, Minus } from 'lucide-react';
import { PresentationScale, TransitionTableData } from '@/engine';

interface TransitionTablePanelProps {
  tableData: TransitionTableData;
  onJumpToStep: (stepIndex: number) => void;
  scale: PresentationScale;
}

export const TransitionTablePanel: React.FC<TransitionTablePanelProps> = ({
  tableData,
  onJumpToStep,
  scale,
}) => {
  const [showOutputCol, setShowOutputCol] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const rowCount =
    tableData.kind === 'nested' ? tableData.nestedRows.length : tableData.singleRows.length;

  // Strictly internal container scrollTop — NEVER calls scrollIntoView()
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [rowCount]);

  const cellText =
    scale === 'projector' ? 'text-xs' : scale === 'large' ? 'text-xs' : 'text-[11px]';

  const renderBoolPill = (val: 'TRUE' | 'FALSE' | '…' | '—') => {
    if (val === 'TRUE') {
      return (
        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          TRUE
        </span>
      );
    }
    if (val === 'FALSE') {
      return (
        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
          FALSE
        </span>
      );
    }
    return <span className="text-slate-400 font-mono">{val}</span>;
  };

  return (
    <div className="lg:col-span-7 lg:h-[260px] h-[260px] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Table2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100 truncate">
            Transition Table of Looping
          </h2>
          <span className="hidden sm:inline text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            (Click any row to jump)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowOutputCol((s) => !s)}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border transition shrink-0 ${
            showOutputCol
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          {showOutputCol ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
          <span>Output Col</span>
        </button>
      </div>

      {/* Scrollable Table Container */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-auto"
        data-testid="transition-table-panel"
      >
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
            <tr>
              {tableData.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-2.5 py-1.5 text-[11px] font-mono font-extrabold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
              {showOutputCol && (
                <th className="px-2.5 py-1.5 text-[11px] font-mono font-extrabold text-sky-700 dark:text-sky-300 whitespace-nowrap">
                  Output
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {tableData.kind === 'single' ? (
              tableData.singleRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={tableData.headers.length + (showOutputCol ? 1 : 0)}
                    className="px-3 py-8 text-center text-xs text-slate-400 dark:text-slate-500"
                  >
                    Step forward to populate the Transition Table of Looping progressively.
                  </td>
                </tr>
              ) : (
                tableData.singleRows.map((row) => (
                  <tr
                    key={row.rowId}
                    onClick={() => onJumpToStep(row.stepIndex)}
                    className={`cursor-pointer transition-colors ${cellText} ${
                      row.isActive
                        ? 'bg-indigo-50/90 dark:bg-indigo-950/50 font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="px-2.5 py-1.5 font-mono font-bold text-purple-700 dark:text-purple-300 tabular-nums">
                      {row.varValue}
                    </td>
                    <td className="px-2.5 py-1.5 font-mono text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {row.substitutedCondition}
                    </td>
                    <td className="px-2.5 py-1.5">{renderBoolPill(row.booleanResult)}</td>
                    <td className="px-2.5 py-1.5 font-mono font-bold whitespace-nowrap">
                      {row.updateValue.includes('Exit Loop') ? (
                        <span className="text-rose-600 dark:text-rose-400">{row.updateValue}</span>
                      ) : (
                        <span className="text-amber-700 dark:text-amber-300">{row.updateValue}</span>
                      )}
                    </td>
                    {showOutputCol && (
                      <td className="px-2.5 py-1.5 font-mono text-sky-700 dark:text-sky-300">
                        {row.outputValue}
                      </td>
                    )}
                  </tr>
                ))
              )
            ) : tableData.nestedRows.length === 0 ? (
              <tr>
                <td
                  colSpan={tableData.headers.length + (showOutputCol ? 1 : 0)}
                  className="px-3 py-8 text-center text-xs text-slate-400 dark:text-slate-500"
                >
                  Step forward to trace outer (i) and inner (j) transitions progressively.
                </td>
              </tr>
            ) : (
              tableData.nestedRows.map((row) => (
                <tr
                  key={row.rowId}
                  onClick={() => onJumpToStep(row.stepIndex)}
                  className={`cursor-pointer transition-colors ${cellText} ${
                    row.isActive
                      ? 'bg-indigo-50/90 dark:bg-indigo-950/50 font-semibold'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <td className="px-2 py-1.5 font-mono font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                    {row.outerValue}
                  </td>
                  <td className="px-2 py-1.5 font-mono text-slate-800 dark:text-slate-200 whitespace-nowrap">
                    {row.outerCondition}
                  </td>
                  <td className="px-2 py-1.5">{renderBoolPill(row.outerBool)}</td>
                  <td className="px-2 py-1.5 font-mono font-bold text-teal-700 dark:text-teal-300 tabular-nums">
                    {row.innerValue}
                  </td>
                  <td className="px-2 py-1.5 font-mono text-slate-800 dark:text-slate-200 whitespace-nowrap">
                    {row.innerCondition}
                  </td>
                  <td className="px-2 py-1.5">{renderBoolPill(row.innerBool)}</td>
                  <td className="px-2 py-1.5 font-mono font-bold text-amber-700 dark:text-amber-300 whitespace-nowrap">
                    {row.innerUpdate}
                  </td>
                  <td className="px-2 py-1.5 font-mono font-bold whitespace-nowrap">
                    {row.outerUpdate === 'Exit Loop' ? (
                      <span className="text-rose-600 dark:text-rose-400">Exit Loop</span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-300">{row.outerUpdate}</span>
                    )}
                  </td>
                  {showOutputCol && (
                    <td className="px-2 py-1.5 font-mono text-sky-700 dark:text-sky-300 whitespace-nowrap">
                      {row.outputValue}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
