'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sliders, Sparkles, AlertTriangle, ShieldAlert } from 'lucide-react';
import {
  CLASSROOM_PRESETS,
  ComparisonOp,
  InnerBoundMode,
  LoopConfig,
  LoopType,
  NestedPrintPattern,
  PresetCategory,
  PresetDefinition,
  UpdateDir,
  ValidationResult,
  ViewMode,
} from '@/engine';

interface ParameterCustomizerProps {
  viewMode: ViewMode;
  config: LoopConfig;
  validation: ValidationResult;
  onChangeConfig: (patch: Partial<LoopConfig>) => void;
  onSelectPreset: (preset: PresetDefinition) => void;
  activePresetId: string;
}

const OPERATORS: ComparisonOp[] = ['<', '<=', '>', '>=', '==', '!='];
const CATEGORIES: PresetCategory[] = [
  'Basic',
  'Nested Loops (i & j)',
  'Step Variations',
  'Edge Cases & Safety',
];

export const ParameterCustomizer: React.FC<ParameterCustomizerProps> = ({
  viewMode,
  config,
  validation,
  onChangeConfig,
  onSelectPreset,
  activePresetId,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const isNested = viewMode === 'nested-for';

  const handleNumber = (field: keyof LoopConfig, raw: string) => {
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      onChangeConfig({ [field]: parsed } as Partial<LoopConfig>);
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
      {/* Slim Header Bar */}
      <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
            Parameters &amp; Presets
          </span>
          {!validation.valid && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              <ShieldAlert className="w-3 h-3" />
              {validation.errors.length} Error{validation.errors.length > 1 ? 's' : ''}
            </span>
          )}
          {validation.valid && validation.warnings.length > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <AlertTriangle className="w-3 h-3" />
              {validation.infiniteLoopRisk ? 'Infinite Loop Guard Active' : 'Initially False Condition'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <label htmlFor="preset-select" className="sr-only">
              Classroom Preset
            </label>
            <select
              id="preset-select"
              value={activePresetId}
              onChange={(e) => {
                const found = CLASSROOM_PRESETS.find((p) => p.id === e.target.value);
                if (found) onSelectPreset(found);
              }}
              className="text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="custom">Custom Configuration</option>
              {CATEGORIES.map((cat) => (
                <optgroup key={cat} label={cat}>
                  {CLASSROOM_PRESETS.filter((p) => p.category === cat).map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-expanded={!collapsed}
          >
            <span>{collapsed ? 'Expand' : 'Collapse'}</span>
            {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Inputs Body */}
      {!collapsed && (
        <div className="p-3 space-y-2.5">
          {/* Outer / Single Loop Controls */}
          <div className="flex flex-wrap items-end gap-2">
            {isNested && (
              <span className="self-center px-2 py-1 rounded-md text-[11px] font-extrabold uppercase bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                Outer Loop
              </span>
            )}
            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>Variable</span>
              <input
                type="text"
                value={config.variableName}
                onChange={(e) => onChangeConfig({ variableName: e.target.value.trim() })}
                className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>Start</span>
              <input
                type="number"
                value={config.startValue}
                onChange={(e) => handleNumber('startValue', e.target.value)}
                className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>Operator</span>
              <select
                value={config.operator}
                onChange={(e) => onChangeConfig({ operator: e.target.value as ComparisonOp })}
                className="w-16 px-1.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              >
                {OPERATORS.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>End</span>
              <input
                type="number"
                value={config.endValue}
                onChange={(e) => handleNumber('endValue', e.target.value)}
                className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>Direction</span>
              <select
                value={config.direction}
                onChange={(e) => onChangeConfig({ direction: e.target.value as UpdateDir })}
                className="w-28 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white"
              >
                <option value="inc">Increment (+)</option>
                <option value="dec">Decrement (-)</option>
              </select>
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>Step</span>
              <input
                type="number"
                min={0}
                value={config.stepValue}
                onChange={(e) => handleNumber('stepValue', e.target.value)}
                className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <span>Safety Limit</span>
              <input
                type="number"
                min={10}
                max={2000}
                value={config.maxSteps}
                onChange={(e) => handleNumber('maxSteps', e.target.value)}
                className="w-20 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
            </label>
          </div>

          {/* Inner Loop Controls (only in Nested Loop mode) */}
          {isNested && (
            <div className="flex flex-wrap items-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="self-center px-2 py-1 rounded-md text-[11px] font-extrabold uppercase bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                Inner Loop
              </span>

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Inner Var</span>
                <input
                  type="text"
                  value={config.innerVariableName}
                  onChange={(e) => onChangeConfig({ innerVariableName: e.target.value.trim() })}
                  className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
                />
              </label>

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Start</span>
                <input
                  type="number"
                  value={config.innerStartValue}
                  onChange={(e) => handleNumber('innerStartValue', e.target.value)}
                  className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
                />
              </label>

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Operator</span>
                <select
                  value={config.innerOperator}
                  onChange={(e) => onChangeConfig({ innerOperator: e.target.value as ComparisonOp })}
                  className="w-16 px-1.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
                >
                  {OPERATORS.map((op) => (
                    <option key={op} value={op}>
                      {op}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Inner Bound</span>
                <select
                  value={config.innerBoundMode}
                  onChange={(e) => onChangeConfig({ innerBoundMode: e.target.value as InnerBoundMode })}
                  className="w-32 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white"
                >
                  <option value="fixed">Fixed Integer (#)</option>
                  <option value="outer">Outer Var ({config.variableName || 'i'})</option>
                </select>
              </label>

              {config.innerBoundMode === 'fixed' && (
                <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  <span>Inner End</span>
                  <input
                    type="number"
                    value={config.innerEndValue}
                    onChange={(e) => handleNumber('innerEndValue', e.target.value)}
                    className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
                  />
                </label>
              )}

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Direction</span>
                <select
                  value={config.innerDirection}
                  onChange={(e) => onChangeConfig({ innerDirection: e.target.value as UpdateDir })}
                  className="w-28 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white"
                >
                  <option value="inc">Increment (+)</option>
                  <option value="dec">Decrement (-)</option>
                </select>
              </label>

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Step</span>
                <input
                  type="number"
                  min={0}
                  value={config.innerStepValue}
                  onChange={(e) => handleNumber('innerStepValue', e.target.value)}
                  className="w-16 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
                />
              </label>

              <label className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Print Pattern</span>
                <select
                  value={config.nestedPrintPattern}
                  onChange={(e) => onChangeConfig({ nestedPrintPattern: e.target.value as NestedPrintPattern })}
                  className="w-36 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white"
                >
                  <option value="coords">(i,j) Coordinates</option>
                  <option value="stars">* Star Pattern</option>
                  <option value="mult">i * j Mult Table</option>
                </select>
              </label>
            </div>
          )}

          {/* Validation Errors (only when invalid) */}
          {!validation.valid && (
            <div
              role="alert"
              className="rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3 py-2 text-xs text-rose-700 dark:text-rose-200 space-y-0.5"
            >
              {validation.errors.map((err, idx) => (
                <div key={idx} className="font-medium">
                  • {err.message}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
