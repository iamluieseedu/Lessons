'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import {
  AnatomyPart,
  ExecutionStep,
  FlowchartNodeId,
  GeneratedCode,
  LoopType,
} from '@/engine';

interface FlowchartPanelProps {
  loopType: LoopType;
  code: GeneratedCode;
  step: ExecutionStep | null;
  activeAnatomy: AnatomyPart;
}

function mapAnatomyToNodes(loopType: LoopType, part: AnatomyPart): FlowchartNodeId[] {
  if (!part) return [];
  if (loopType === 'nested-for') {
    switch (part) {
      case 'init':
        return ['outer-init', 'inner-init'];
      case 'condition':
        return ['outer-cond', 'inner-cond'];
      case 'body':
        return ['inner-body'];
      case 'update':
        return ['inner-update', 'outer-update'];
    }
  }
  switch (part) {
    case 'init':
      return ['init'];
    case 'condition':
      return ['condition'];
    case 'body':
      return ['body'];
    case 'update':
      return ['update'];
  }
}

function getEdgeKeyframes(loopType: LoopType, edge: string | null): { x: number[]; y: number[] } | null {
  if (!edge) return null;

  if (loopType === 'for' || loopType === 'while') {
    const map: Record<string, { x: number[]; y: number[] }> = {
      'start->init': { x: [180, 180], y: [38, 66] },
      'init->cond': { x: [180, 180], y: [104, 130] },
      'cond->body': { x: [180, 180], y: [186, 214] },
      'body->update': { x: [180, 180], y: [252, 278] },
      'update->cond': { x: [255, 315, 315, 245], y: [297, 297, 158, 158] },
      'cond->end': { x: [115, 50, 50, 135], y: [158, 158, 358, 358] },
    };
    return map[edge] ?? null;
  }

  if (loopType === 'do-while') {
    const map: Record<string, { x: number[]; y: number[] }> = {
      'start->init': { x: [180, 180], y: [38, 64] },
      'init->body': { x: [180, 180], y: [100, 128] },
      'body->update': { x: [180, 180], y: [166, 192] },
      'update->cond': { x: [180, 180], y: [230, 256] },
      'cond->body': { x: [245, 315, 315, 255], y: [284, 284, 147, 147] },
      'cond->end': { x: [180, 180], y: [312, 342] },
    };
    return map[edge] ?? null;
  }

  // nested-for planar coordinates
  const nestedMap: Record<string, { x: number[]; y: number[] }> = {
    'start->outer-init': { x: [200, 200], y: [32, 50] },
    'outer-init->outer-cond': { x: [200, 200], y: [82, 100] },
    'outer-cond->inner-init': { x: [200, 200], y: [148, 168] },
    'inner-init->inner-cond': { x: [200, 200], y: [200, 220] },
    'inner-cond->inner-body': { x: [200, 200], y: [268, 290] },
    'inner-body->inner-update': { x: [200, 200], y: [324, 344] },
    'inner-update->inner-cond': { x: [265, 338, 338, 268], y: [360, 360, 244, 244] },
    'inner-cond->outer-update': { x: [132, 65, 65], y: [244, 244, 204] },
    'outer-update->outer-cond': { x: [65, 65, 132], y: [164, 124, 124] },
    'outer-cond->end': { x: [268, 378, 378, 248], y: [124, 124, 412, 412] },
  };
  return nestedMap[edge] ?? null;
}

export const FlowchartPanel: React.FC<FlowchartPanelProps> = ({
  loopType,
  code,
  step,
  activeAnatomy,
}) => {
  const anatomyNodes = mapAnatomyToNodes(loopType, activeAnatomy);
  const activeNode = anatomyNodes.length > 0 ? null : step?.flowchartNode ?? 'start';
  const activeEdge = anatomyNodes.length > 0 ? null : step?.flowchartEdge ?? null;
  const particleKeyframes = getEdgeKeyframes(loopType, activeEdge);

  const isNodeActive = (id: FlowchartNodeId) =>
    anatomyNodes.includes(id) || activeNode === id;

  const nodeStyle = (id: FlowchartNodeId, kind: 'start' | 'init' | 'cond' | 'body' | 'update' | 'end') => {
    const active = isNodeActive(id);
    if (!active) {
      return {
        shapeProps: {
          fill: 'currentColor',
          className: 'text-slate-100 dark:text-slate-800 stroke-slate-400 dark:stroke-slate-600',
          strokeWidth: 1.5,
        },
        textClass: 'fill-slate-800 dark:fill-slate-100',
      };
    }
    if (kind === 'cond') {
      const isFalse = step?.conditionEval && !step.conditionEval.result && activeAnatomy === null;
      return isFalse
        ? {
            shapeProps: {
              fill: 'currentColor',
              className: 'text-rose-100 dark:text-rose-900/70 stroke-rose-500',
              strokeWidth: 2.5,
            },
            textClass: 'fill-rose-900 dark:fill-rose-100 font-bold',
          }
        : {
            shapeProps: {
              fill: 'currentColor',
              className: 'text-emerald-100 dark:text-emerald-900/70 stroke-emerald-500',
              strokeWidth: 2.5,
            },
            textClass: 'fill-emerald-900 dark:fill-emerald-100 font-bold',
          };
    }
    const palettes = {
      start: {
        className: 'text-indigo-100 dark:text-indigo-900/70 stroke-indigo-500',
        textClass: 'fill-indigo-900 dark:fill-indigo-100 font-bold',
      },
      init: {
        className: 'text-purple-100 dark:text-purple-900/70 stroke-purple-500',
        textClass: 'fill-purple-900 dark:fill-purple-100 font-bold',
      },
      body: {
        className: 'text-sky-100 dark:text-sky-900/70 stroke-sky-500',
        textClass: 'fill-sky-900 dark:fill-sky-100 font-bold',
      },
      update: {
        className: 'text-amber-100 dark:text-amber-900/70 stroke-amber-500',
        textClass: 'fill-amber-900 dark:fill-amber-100 font-bold',
      },
      end: {
        className: 'text-slate-200 dark:text-slate-700 stroke-indigo-500',
        textClass: 'fill-slate-900 dark:fill-white font-bold',
      },
    };
    return {
      shapeProps: {
        fill: 'currentColor',
        className: palettes[kind].className,
        strokeWidth: 2.5,
      },
      textClass: palettes[kind].textClass,
    };
  };

  const edgeClass = (edgeId: string) =>
    activeEdge === edgeId
      ? 'stroke-indigo-500 dark:stroke-indigo-400 stroke-[2.5]'
      : 'stroke-slate-400 dark:stroke-slate-600 stroke-[1.5]';

  const expr = code.expressions;
  const topologyLabel =
    loopType === 'nested-for'
      ? 'Planar Nested Loop'
      : loopType === 'do-while'
      ? 'Post-Test Loop'
      : 'Pre-Test Loop';

  return (
    <div className="lg:col-span-4 lg:h-[410px] h-[340px] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            Execution Flowchart
          </h2>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
          {topologyLabel}
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="flex-1 flex items-center justify-center p-2 overflow-hidden bg-slate-50/30 dark:bg-slate-950/30">
        {loopType === 'nested-for' ? (
          <svg
            viewBox="0 0 410 440"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-[355px]"
            role="img"
            aria-label="Nested Loop Planar Flowchart"
          >
            <defs>
              <marker id="arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
              </marker>
              <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500 dark:fill-indigo-400" />
              </marker>
            </defs>

            {/* Edges (Zero Crossings) */}
            <path d="M 200 32 L 200 50" fill="none" className={edgeClass('start->outer-init')} markerEnd={activeEdge === 'start->outer-init' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />
            <path d="M 200 82 L 200 100" fill="none" className={edgeClass('outer-init->outer-cond')} markerEnd={activeEdge === 'outer-init->outer-cond' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />
            <path d="M 200 148 L 200 168" fill="none" className={edgeClass('outer-cond->inner-init')} markerEnd={activeEdge === 'outer-cond->inner-init' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />
            <path d="M 200 200 L 200 220" fill="none" className={edgeClass('inner-init->inner-cond')} markerEnd={activeEdge === 'inner-init->inner-cond' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />
            <path d="M 200 268 L 200 290" fill="none" className={edgeClass('inner-cond->inner-body')} markerEnd={activeEdge === 'inner-cond->inner-body' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />
            <path d="M 200 324 L 200 344" fill="none" className={edgeClass('inner-body->inner-update')} markerEnd={activeEdge === 'inner-body->inner-update' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />

            {/* Inner Right Loopback */}
            <path d="M 265 360 L 338 360 L 338 244 L 268 244" fill="none" className={edgeClass('inner-update->inner-cond')} markerEnd={activeEdge === 'inner-update->inner-cond' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />

            {/* Inner FALSE -> Outer Update (Left Channel) */}
            <path d="M 132 244 L 65 244 L 65 204" fill="none" className={edgeClass('inner-cond->outer-update')} markerEnd={activeEdge === 'inner-cond->outer-update' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />
            {/* Outer Update -> Outer Cond (Left Channel Up) */}
            <path d="M 65 164 L 65 124 L 132 124" fill="none" className={edgeClass('outer-update->outer-cond')} markerEnd={activeEdge === 'outer-update->outer-cond' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />

            {/* Outer FALSE -> End (Far Right Outer Channel - Zero Crossings) */}
            <path d="M 268 124 L 378 124 L 378 412 L 248 412" fill="none" className={edgeClass('outer-cond->end')} markerEnd={activeEdge === 'outer-cond->end' ? 'url(#arrow-active)' : 'url(#arrow-dim)'} />

            {/* Branch Labels */}
            <text x="208" y="161" className="text-[9px] font-bold fill-emerald-600 dark:fill-emerald-400">TRUE</text>
            <text x="208" y="282" className="text-[9px] font-bold fill-emerald-600 dark:fill-emerald-400">TRUE</text>
            <text x="90" y="238" className="text-[9px] font-bold fill-rose-600 dark:fill-rose-400">FALSE</text>
            <text x="292" y="118" className="text-[9px] font-bold fill-rose-600 dark:fill-rose-400">FALSE</text>
            <text x="342" y="305" className="text-[8px] font-semibold fill-amber-600 dark:fill-amber-400" transform="rotate(-90 342 305)">Inner Loop</text>

            {/* Start Oval */}
            {(() => {
              const s = nodeStyle('start', 'start');
              return (
                <g data-flowchart-node="start">
                  <rect x="155" y="6" width="90" height="26" rx="13" {...s.shapeProps} />
                  <text x="200" y="23" textAnchor="middle" className={`text-[11px] font-mono ${s.textClass}`}>Start</text>
                </g>
              );
            })()}

            {/* Outer Init Rect */}
            {(() => {
              const s = nodeStyle('outer-init', 'init');
              return (
                <g data-flowchart-node="outer-init">
                  <rect x="135" y="50" width="130" height="32" rx="5" {...s.shapeProps} />
                  <text x="200" y="70" textAnchor="middle" className={`text-[11px] font-mono ${s.textClass}`}>Outer: {expr.outerInit}</text>
                </g>
              );
            })()}

            {/* Outer Cond Diamond */}
            {(() => {
              const s = nodeStyle('outer-cond', 'cond');
              return (
                <g data-flowchart-node="outer-cond">
                  <polygon points="200,100 268,124 200,148 132,124" {...s.shapeProps} />
                  <text x="200" y="128" textAnchor="middle" className={`text-[11px] font-mono ${s.textClass}`}>{expr.outerCondition}?</text>
                </g>
              );
            })()}

            {/* Inner Init Rect */}
            {(() => {
              const s = nodeStyle('inner-init', 'init');
              return (
                <g data-flowchart-node="inner-init">
                  <rect x="128" y="168" width="144" height="32" rx="5" {...s.shapeProps} />
                  <text x="200" y="182" textAnchor="middle" className={`text-[10px] font-mono ${s.textClass}`}>{expr.innerInit}</text>
                  <text x="200" y="194" textAnchor="middle" className="text-[8px] font-sans fill-purple-600 dark:fill-purple-300">(Resets each row!)</text>
                </g>
              );
            })()}

            {/* Inner Cond Diamond */}
            {(() => {
              const s = nodeStyle('inner-cond', 'cond');
              return (
                <g data-flowchart-node="inner-cond">
                  <polygon points="200,220 268,244 200,268 132,244" {...s.shapeProps} />
                  <text x="200" y="248" textAnchor="middle" className={`text-[11px] font-mono ${s.textClass}`}>{expr.innerCondition}?</text>
                </g>
              );
            })()}

            {/* Inner Body Parallelogram */}
            {(() => {
              const s = nodeStyle('inner-body', 'body');
              return (
                <g data-flowchart-node="inner-body">
                  <polygon points="145,290 265,290 255,324 135,324" {...s.shapeProps} />
                  <text x="200" y="311" textAnchor="middle" className={`text-[10px] font-mono ${s.textClass}`}>printf(...)</text>
                </g>
              );
            })()}

            {/* Inner Update Rect */}
            {(() => {
              const s = nodeStyle('inner-update', 'update');
              return (
                <g data-flowchart-node="inner-update">
                  <rect x="135" y="344" width="130" height="30" rx="5" {...s.shapeProps} />
                  <text x="200" y="363" textAnchor="middle" className={`text-[11px] font-mono ${s.textClass}`}>{expr.innerUpdate}</text>
                </g>
              );
            })()}

            {/* Left Channel: \n & Outer Update Rect */}
            {(() => {
              const s = nodeStyle('outer-update', 'update');
              return (
                <g data-flowchart-node="outer-update">
                  <rect x="12" y="164" width="106" height="40" rx="5" {...s.shapeProps} />
                  <text x="65" y="180" textAnchor="middle" className={`text-[9px] font-mono ${s.textClass}`}>printf(&quot;\n&quot;)</text>
                  <text x="65" y="195" textAnchor="middle" className={`text-[10px] font-mono ${s.textClass}`}>{expr.outerUpdate}</text>
                </g>
              );
            })()}

            {/* End Oval */}
            {(() => {
              const s = nodeStyle('end', 'end');
              return (
                <g data-flowchart-node="end">
                  <rect x="155" y="398" width="90" height="28" rx="14" {...s.shapeProps} />
                  <text x="200" y="416" textAnchor="middle" className={`text-[11px] font-mono ${s.textClass}`}>End</text>
                </g>
              );
            })()}

            {/* Animated SVG Particle */}
            {particleKeyframes && (
              <motion.circle
                key={`${step?.stepIndex}-${activeEdge}`}
                r={5}
                className="fill-indigo-500 dark:fill-amber-400"
                initial={{ cx: particleKeyframes.x[0], cy: particleKeyframes.y[0], opacity: 1 }}
                animate={{ cx: particleKeyframes.x, cy: particleKeyframes.y, opacity: [1, 1, 0.85] }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              />
            )}
          </svg>
        ) : loopType === 'do-while' ? (
          <svg
            viewBox="0 0 360 390"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-[355px]"
            role="img"
            aria-label="Do-While Post-Test Flowchart"
          >
            <defs>
              <marker id="dw-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
              </marker>
              <marker id="dw-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500 dark:fill-indigo-400" />
              </marker>
            </defs>

            <path d="M 180 38 L 180 64" fill="none" className={edgeClass('start->init')} markerEnd={activeEdge === 'start->init' ? 'url(#dw-active)' : 'url(#dw-dim)'} />
            <path d="M 180 100 L 180 128" fill="none" className={edgeClass('init->body')} markerEnd={activeEdge === 'init->body' ? 'url(#dw-active)' : 'url(#dw-dim)'} />
            <path d="M 180 166 L 180 192" fill="none" className={edgeClass('body->update')} markerEnd={activeEdge === 'body->update' ? 'url(#dw-active)' : 'url(#dw-dim)'} />
            <path d="M 180 230 L 180 256" fill="none" className={edgeClass('update->cond')} markerEnd={activeEdge === 'update->cond' ? 'url(#dw-active)' : 'url(#dw-dim)'} />
            <path d="M 245 284 L 315 284 L 315 147 L 255 147" fill="none" className={edgeClass('cond->body')} markerEnd={activeEdge === 'cond->body' ? 'url(#dw-active)' : 'url(#dw-dim)'} />
            <path d="M 180 312 L 180 342" fill="none" className={edgeClass('cond->end')} markerEnd={activeEdge === 'cond->end' ? 'url(#dw-active)' : 'url(#dw-dim)'} />

            <text x="260" y="276" className="text-[10px] font-bold fill-emerald-600 dark:fill-emerald-400">TRUE</text>
            <text x="190" y="330" className="text-[10px] font-bold fill-rose-600 dark:fill-rose-400">FALSE</text>

            {(() => {
              const s = nodeStyle('start', 'start');
              return (
                <g data-flowchart-node="start">
                  <rect x="130" y="8" width="100" height="30" rx="15" {...s.shapeProps} />
                  <text x="180" y="27" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>Start</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('init', 'init');
              return (
                <g data-flowchart-node="init">
                  <rect x="108" y="64" width="144" height="36" rx="6" {...s.shapeProps} />
                  <text x="180" y="86" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>{expr.outerInit}</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('body', 'body');
              return (
                <g data-flowchart-node="body">
                  <polygon points="115,128 258,128 245,166 102,166" {...s.shapeProps} />
                  <text x="180" y="151" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>printf(&quot;%d&quot;, {code.expressions.outerInit.split(' ')[0]})</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('update', 'update');
              return (
                <g data-flowchart-node="update">
                  <rect x="108" y="192" width="144" height="36" rx="6" {...s.shapeProps} />
                  <text x="180" y="214" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>{expr.outerUpdate}</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('condition', 'cond');
              return (
                <g data-flowchart-node="condition">
                  <polygon points="180,256 245,284 180,312 115,284" {...s.shapeProps} />
                  <text x="180" y="288" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>{expr.outerCondition}?</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('end', 'end');
              return (
                <g data-flowchart-node="end">
                  <rect x="130" y="344" width="100" height="30" rx="15" {...s.shapeProps} />
                  <text x="180" y="363" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>End</text>
                </g>
              );
            })()}

            {particleKeyframes && (
              <motion.circle
                key={`${step?.stepIndex}-${activeEdge}`}
                r={5}
                className="fill-indigo-500 dark:fill-amber-400"
                initial={{ cx: particleKeyframes.x[0], cy: particleKeyframes.y[0], opacity: 1 }}
                animate={{ cx: particleKeyframes.x, cy: particleKeyframes.y, opacity: [1, 1, 0.85] }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              />
            )}
          </svg>
        ) : (
          /* Pre-Test Loop (for / while) */
          <svg
            viewBox="0 0 360 390"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-[355px]"
            role="img"
            aria-label="Pre-Test Loop Flowchart"
          >
            <defs>
              <marker id="pt-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
              </marker>
              <marker id="pt-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500 dark:fill-indigo-400" />
              </marker>
            </defs>

            <path d="M 180 38 L 180 66" fill="none" className={edgeClass('start->init')} markerEnd={activeEdge === 'start->init' ? 'url(#pt-active)' : 'url(#pt-dim)'} />
            <path d="M 180 104 L 180 130" fill="none" className={edgeClass('init->cond')} markerEnd={activeEdge === 'init->cond' ? 'url(#pt-active)' : 'url(#pt-dim)'} />
            <path d="M 180 186 L 180 214" fill="none" className={edgeClass('cond->body')} markerEnd={activeEdge === 'cond->body' ? 'url(#pt-active)' : 'url(#pt-dim)'} />
            <path d="M 180 252 L 180 278" fill="none" className={edgeClass('body->update')} markerEnd={activeEdge === 'body->update' ? 'url(#pt-active)' : 'url(#pt-dim)'} />
            <path d="M 255 297 L 315 297 L 315 158 L 245 158" fill="none" className={edgeClass('update->cond')} markerEnd={activeEdge === 'update->cond' ? 'url(#pt-active)' : 'url(#pt-dim)'} />
            <path d="M 115 158 L 50 158 L 50 358 L 130 358" fill="none" className={edgeClass('cond->end')} markerEnd={activeEdge === 'cond->end' ? 'url(#pt-active)' : 'url(#pt-dim)'} />

            <text x="190" y="204" className="text-[10px] font-bold fill-emerald-600 dark:fill-emerald-400">TRUE</text>
            <text x="64" y="150" className="text-[10px] font-bold fill-rose-600 dark:fill-rose-400">FALSE</text>

            {(() => {
              const s = nodeStyle('start', 'start');
              return (
                <g data-flowchart-node="start">
                  <rect x="130" y="8" width="100" height="30" rx="15" {...s.shapeProps} />
                  <text x="180" y="27" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>Start</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('init', 'init');
              return (
                <g data-flowchart-node="init">
                  <rect x="108" y="66" width="144" height="38" rx="6" {...s.shapeProps} />
                  <text x="180" y="89" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>{expr.outerInit}</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('condition', 'cond');
              return (
                <g data-flowchart-node="condition">
                  <polygon points="180,130 245,158 180,186 115,158" {...s.shapeProps} />
                  <text x="180" y="162" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>{expr.outerCondition}?</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('body', 'body');
              return (
                <g data-flowchart-node="body">
                  <polygon points="115,214 258,214 245,252 102,252" {...s.shapeProps} />
                  <text x="180" y="237" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>printf(&quot;%d&quot;, {code.expressions.outerInit.split(' ')[0]})</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('update', 'update');
              return (
                <g data-flowchart-node="update">
                  <rect x="108" y="278" width="144" height="38" rx="6" {...s.shapeProps} />
                  <text x="180" y="301" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>{expr.outerUpdate}</text>
                </g>
              );
            })()}

            {(() => {
              const s = nodeStyle('end', 'end');
              return (
                <g data-flowchart-node="end">
                  <rect x="130" y="343" width="100" height="30" rx="15" {...s.shapeProps} />
                  <text x="180" y="362" textAnchor="middle" className={`text-xs font-mono ${s.textClass}`}>End</text>
                </g>
              );
            })()}

            {particleKeyframes && (
              <motion.circle
                key={`${step?.stepIndex}-${activeEdge}`}
                r={5}
                className="fill-indigo-500 dark:fill-amber-400"
                initial={{ cx: particleKeyframes.x[0], cy: particleKeyframes.y[0], opacity: 1 }}
                animate={{ cx: particleKeyframes.x, cy: particleKeyframes.y, opacity: [1, 1, 0.85] }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              />
            )}
          </svg>
        )}
      </div>
    </div>
  );
};
