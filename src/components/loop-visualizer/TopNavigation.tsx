'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Code2,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  Monitor,
  GitCompare,
  Layers,
  Repeat,
} from 'lucide-react';
import { PresentationScale, ViewMode } from '@/engine';

interface TopNavigationProps {
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  presentationScale: PresentationScale;
  onChangePresentationScale: (scale: PresentationScale) => void;
  isDark: boolean;
  onToggleDark: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const MODULE_TABS: { id: ViewMode; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'for', label: 'For Loop', shortLabel: 'for', icon: <Repeat className="w-3.5 h-3.5" /> },
  { id: 'while', label: 'While Loop', shortLabel: 'while', icon: <Repeat className="w-3.5 h-3.5" /> },
  { id: 'do-while', label: 'Do-While Loop', shortLabel: 'do-while', icon: <Repeat className="w-3.5 h-3.5" /> },
  { id: 'nested-for', label: 'Nested Loop (i, j)', shortLabel: 'Nested', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'compare', label: 'Compare Loops', shortLabel: 'Compare', icon: <GitCompare className="w-3.5 h-3.5" /> },
];

export const TopNavigation: React.FC<TopNavigationProps> = ({
  viewMode,
  onChangeViewMode,
  presentationScale,
  onChangePresentationScale,
  isDark,
  onToggleDark,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Back + Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/courses/cpp-programming"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            title="Back to C/C++ Course"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Course</span>
          </Link>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white truncate">
              C Programming Loop Visualizer
            </h1>
          </div>
        </div>

        {/* Center: Module Tabs */}
        <nav
          aria-label="Loop Modules"
          className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto"
        >
          {MODULE_TABS.map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeViewMode(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.icon}
                <span className="hidden md:inline">{tab.label}</span>
                <span className="md:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Presentation Scale, Fullscreen, Dark Mode */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className="hidden sm:inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800"
            title="Presentation Font Scale"
          >
            <Monitor className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 ml-1" />
            {(['standard', 'large', 'projector'] as PresentationScale[]).map((scale) => {
              const label = scale === 'standard' ? 'Standard' : scale === 'large' ? 'Large' : 'Projector XL';
              const active = presentationScale === scale;
              return (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onChangePresentationScale(scale)}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-indigo-500'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title={isFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
