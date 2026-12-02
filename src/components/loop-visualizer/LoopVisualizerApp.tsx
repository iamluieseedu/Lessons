'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnatomyPart,
  DEFAULT_LOOP_CONFIG,
  LoopConfig,
  LoopType,
  PresetDefinition,
  PresentationScale,
  ViewMode,
  buildTransitionTable,
  simulateLoop,
  validateLoopConfig,
} from '@/engine';
import { TopNavigation } from './TopNavigation';
import { ParameterCustomizer } from './ParameterCustomizer';
import { ExecutionControls } from './ExecutionControls';
import { SourceCodePanel } from './SourceCodePanel';
import { FlowchartPanel } from './FlowchartPanel';
import { VariableInspectorPanel } from './VariableInspectorPanel';
import { TransitionTablePanel } from './TransitionTablePanel';
import { ConsolePanel } from './ConsolePanel';
import { CompareLoopsView } from './CompareLoopsView';

export const LoopVisualizerApp: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>('for');
  const [config, setConfig] = useState<LoopConfig>(DEFAULT_LOOP_CONFIG);
  const [activePresetId, setActivePresetId] = useState<string>('count-1-to-5');
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedSeconds, setSpeedSeconds] = useState<number>(0.65);
  const [presentationScale, setPresentationScale] = useState<PresentationScale>('standard');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showAnatomy, setShowAnatomy] = useState<boolean>(false);
  const [activeAnatomy, setActiveAnatomy] = useState<AnatomyPart>(null);

  const activeLoopType: LoopType = viewMode === 'compare' ? 'for' : viewMode;

  const validation = useMemo(
    () => validateLoopConfig(config, activeLoopType),
    [config, activeLoopType]
  );

  const simulation = useMemo(() => {
    if (!validation.valid) return null;
    return simulateLoop(activeLoopType, config);
  }, [validation.valid, activeLoopType, config]);

  const totalSteps = simulation?.steps.length ?? 1;
  const clampedStepIndex = Math.min(currentStepIndex, Math.max(totalSteps - 1, 0));
  const currentStep = simulation?.steps[clampedStepIndex] ?? null;

  const transitionTable = useMemo(() => {
    if (!simulation) {
      return { kind: 'single' as const, headers: ['i = 1', 'i <= 5', 'True or False?', 'i++'], singleRows: [], nestedRows: [] };
    }
    return buildTransitionTable(simulation, clampedStepIndex);
  }, [simulation, clampedStepIndex]);

  // Handlers
  const handleChangeViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    setCurrentStepIndex(0);
    setIsPlaying(false);
    setActiveAnatomy(null);
  }, []);

  const handleChangeConfig = useCallback((patch: Partial<LoopConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
    setActivePresetId('custom');
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, []);

  const handleSelectPreset = useCallback((preset: PresetDefinition) => {
    setConfig((prev) => ({ ...prev, ...preset.config }));
    setViewMode(preset.recommendedLoopType);
    setActivePresetId(preset.id);
    setCurrentStepIndex(0);
    setIsPlaying(false);
    setActiveAnatomy(null);
  }, []);

  const handleStartExecution = useCallback(() => {
    if (!simulation) return;
    setActiveAnatomy(null);
    setCurrentStepIndex(simulation.steps.length > 1 ? 1 : 0);
    setIsPlaying(false);
  }, [simulation]);

  const handlePrevStep = useCallback(() => {
    setIsPlaying(false);
    setActiveAnatomy(null);
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNextStep = useCallback(() => {
    setIsPlaying(false);
    setActiveAnatomy(null);
    setCurrentStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }, [totalSteps]);

  const handleTogglePlay = useCallback(() => {
    setActiveAnatomy(null);
    setIsPlaying((playing) => {
      if (!playing && clampedStepIndex >= totalSteps - 1) {
        setCurrentStepIndex(0);
      }
      return !playing;
    });
  }, [clampedStepIndex, totalSteps]);

  const handleSkipToEnd = useCallback(() => {
    setIsPlaying(false);
    setActiveAnatomy(null);
    setCurrentStepIndex(Math.max(0, totalSteps - 1));
  }, [totalSteps]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setActiveAnatomy(null);
    setCurrentStepIndex(0);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      rootRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Track browser fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Auto Run timer
  useEffect(() => {
    if (!isPlaying || viewMode === 'compare') return;
    if (clampedStepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCurrentStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
    }, Math.round(speedSeconds * 1000));
    return () => window.clearTimeout(timer);
  }, [isPlaying, clampedStepIndex, totalSteps, speedSeconds, viewMode]);

  // Keyboard shortcuts (disabled when focus is inside INPUT, SELECT, or TEXTAREA)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
        return;
      }

      if (e.key === 'ArrowRight') {
        if (viewMode !== 'compare') {
          e.preventDefault();
          handleNextStep();
        }
      } else if (e.key === 'ArrowLeft') {
        if (viewMode !== 'compare') {
          e.preventDefault();
          handlePrevStep();
        }
      } else if (e.code === 'Space' || e.key === ' ') {
        if (viewMode !== 'compare') {
          e.preventDefault();
          handleTogglePlay();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        if (viewMode !== 'compare') {
          e.preventDefault();
          handleReset();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, handleNextStep, handlePrevStep, handleTogglePlay, handleReset, handleToggleFullscreen]);

  const handleApplySpecialDemo = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      variableName: 'i',
      startValue: 6,
      operator: '<=',
      endValue: 5,
      direction: 'inc',
      stepValue: 1,
    }));
    setActivePresetId('initially-false');
  }, []);

  return (
    <div ref={rootRef} className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <TopNavigation
          viewMode={viewMode}
          onChangeViewMode={handleChangeViewMode}
          presentationScale={presentationScale}
          onChangePresentationScale={setPresentationScale}
          isDark={isDark}
          onToggleDark={() => setIsDark((d) => !d)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />

        <main className="max-w-[1600px] mx-auto px-3 sm:px-4 py-3 space-y-2.5">
          {/* Compact Collapsible Parameter & Preset Bar */}
          <ParameterCustomizer
            viewMode={viewMode}
            config={config}
            validation={validation}
            onChangeConfig={handleChangeConfig}
            onSelectPreset={handleSelectPreset}
            activePresetId={activePresetId}
          />

          {viewMode === 'compare' ? (
            <CompareLoopsView
              config={config}
              scale={presentationScale}
              onApplySpecialDemo={handleApplySpecialDemo}
            />
          ) : (
            <>
              {/* Steady Execution Control Toolbar */}
              <ExecutionControls
                currentStepIndex={clampedStepIndex}
                totalSteps={totalSteps}
                isPlaying={isPlaying}
                speedSeconds={speedSeconds}
                disabled={!validation.valid || !simulation}
                showAnatomy={showAnatomy}
                activeAnatomy={activeAnatomy}
                loopType={activeLoopType}
                onStartExecution={handleStartExecution}
                onPrevStep={handlePrevStep}
                onNextStep={handleNextStep}
                onTogglePlay={handleTogglePlay}
                onSkipToEnd={handleSkipToEnd}
                onReset={handleReset}
                onChangeSpeed={setSpeedSeconds}
                onToggleAnatomy={() => setShowAnatomy((s) => !s)}
                onSelectAnatomy={setActiveAnatomy}
              />

              {/* Main Row 1: 3 Equal Synchronized Columns (lg:h-[410px]) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                {simulation ? (
                  <>
                    <SourceCodePanel
                      code={simulation.code}
                      step={currentStep}
                      activeAnatomy={activeAnatomy}
                      scale={presentationScale}
                    />
                    <FlowchartPanel
                      loopType={activeLoopType}
                      code={simulation.code}
                      step={currentStep}
                      activeAnatomy={activeAnatomy}
                    />
                    <VariableInspectorPanel
                      loopType={activeLoopType}
                      step={currentStep}
                      validation={validation}
                      scale={presentationScale}
                    />
                  </>
                ) : (
                  <div className="lg:col-span-12 lg:h-[410px] rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/30 flex items-center justify-center p-6 text-center">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-rose-800 dark:text-rose-200">
                        Fix the parameter validation errors above to resume simulation.
                      </p>
                      <p className="text-xs text-rose-600 dark:text-rose-300">
                        {validation.errors[0]?.message}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Main Row 2: Transition Table (7 cols) + Live Terminal Console (5 cols) (lg:h-[260px]) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                <TransitionTablePanel
                  tableData={transitionTable}
                  onJumpToStep={(idx) => {
                    setIsPlaying(false);
                    setActiveAnatomy(null);
                    setCurrentStepIndex(idx);
                  }}
                  scale={presentationScale}
                />
                <ConsolePanel step={currentStep} scale={presentationScale} />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
