import {
  ExecutionStep,
  LoopConfig,
  LoopType,
  SimulationResult,
  SubExpressionHighlight,
} from './types';
import { generateCCode } from './codeGenerator';
import { applyUpdate, evaluateComparison, formatUpdateExpression } from './validation';

function withKind(span: SubExpressionHighlight, kind: SubExpressionHighlight['kind']): SubExpressionHighlight {
  return { ...span, kind };
}

function formatNestedOutput(config: LoopConfig, outerVal: number, innerVal: number): string {
  switch (config.nestedPrintPattern) {
    case 'stars':
      return '* ';
    case 'mult':
      return `${String(outerVal * innerVal).padStart(2, ' ')} `;
    case 'coords':
    default:
      return `(${outerVal},${innerVal}) `;
  }
}

export function simulateLoop(loopType: LoopType, config: LoopConfig): SimulationResult {
  if (loopType === 'nested-for') {
    return simulateNestedFor(config);
  }
  return simulateSingleLoop(loopType, config);
}

function simulateSingleLoop(loopType: 'for' | 'while' | 'do-while', config: LoopConfig): SimulationResult {
  const code = generateCCode(loopType, config);
  const steps: ExecutionStep[] = [];
  const v = config.variableName;
  const condExpr = code.expressions.outerCondition;
  const updateExpr = code.expressions.outerUpdate;

  let currVal: number | null = null;
  let prevVal: number | null = null;
  let iterationCount = 0;
  let cumulativeOutput = '';
  let passNumber = 0;
  let haltedBySafety = false;
  let haltedReason: string | null = null;

  const pushStep = (step: Omit<ExecutionStep, 'stepIndex'>) => {
    steps.push({ ...step, stepIndex: steps.length });
  };

  // Step 0: Program Start
  pushStep({
    phase: 'start',
    operationLabel: 'Program Start',
    activeLine: code.spans.start.line,
    subHighlight: code.spans.start,
    flowchartNode: 'start',
    flowchartEdge: null,
    outerVar: v,
    outerPrev: null,
    outerCurr: null,
    innerVar: null,
    innerPrev: null,
    innerCurr: null,
    conditionEval: null,
    iterationCount: 0,
    innerIterationCount: 0,
    outputDelta: '',
    cumulativeOutput: '',
    explanation: `Execution begins at main(). Click Next Step or Auto Run to trace the ${loopType} loop step by step.`,
    status: 'ready',
    passNumber: 0,
    innerPassNumber: 0,
  });

  // Step 1: Initialization
  currVal = config.startValue;
  passNumber = 1;
  pushStep({
    phase: 'init',
    operationLabel: 'Initialization',
    activeLine: code.spans.init.line,
    subHighlight: code.spans.init,
    flowchartNode: 'init',
    flowchartEdge: 'start->init',
    outerVar: v,
    outerPrev: null,
    outerCurr: currVal,
    innerVar: null,
    innerPrev: null,
    innerCurr: null,
    conditionEval: null,
    iterationCount: 0,
    innerIterationCount: 0,
    outputDelta: '',
    cumulativeOutput: '',
    explanation: `Initialize loop variable ${v} to ${currVal}. Initialization executes only once before the loop starts.`,
    status: 'running',
    passNumber,
    innerPassNumber: 0,
  });

  if (loopType === 'do-while') {
    // Post-test loop: Body -> Update -> Condition -> (TRUE: Body | FALSE: End)
    let fromEdge = 'init->body';
    while (true) {
      if (steps.length >= config.maxSteps) {
        haltedBySafety = true;
        haltedReason = `Safety Guard triggered after ${config.maxSteps} steps to prevent an infinite loop.`;
        pushStep({
          phase: 'halt-safety',
          operationLabel: 'Safety Guard Halt',
          activeLine: code.spans.condition.line,
          subHighlight: withKind(code.spans.condition, 'error'),
          flowchartNode: 'end',
          flowchartEdge: 'cond->end',
          outerVar: v,
          outerPrev: prevVal,
          outerCurr: currVal,
          innerVar: null,
          innerPrev: null,
          innerCurr: null,
          conditionEval: null,
          iterationCount,
          innerIterationCount: 0,
          outputDelta: '',
          cumulativeOutput,
          explanation: haltedReason,
          notice: {
            type: 'danger',
            text: `Infinite loop prevented! Execution halted safely at ${config.maxSteps} steps.`,
          },
          status: 'halted',
          passNumber,
          innerPassNumber: 0,
        });
        break;
      }

      // Body
      iterationCount += 1;
      const delta = `${currVal}\n`;
      cumulativeOutput += delta;
      pushStep({
        phase: 'body',
        operationLabel: 'Loop Body (printf)',
        activeLine: code.spans.body.line,
        subHighlight: code.spans.body,
        flowchartNode: 'body',
        flowchartEdge: fromEdge,
        outerVar: v,
        outerPrev: prevVal,
        outerCurr: currVal,
        innerVar: null,
        innerPrev: null,
        innerCurr: null,
        conditionEval: null,
        iterationCount,
        innerIterationCount: 0,
        outputDelta: delta,
        cumulativeOutput,
        explanation:
          iterationCount === 1
            ? `In a do-while loop, the body executes BEFORE the condition is checked. printf() prints ${currVal}.`
            : `Loop body executes (iteration #${iterationCount}): printf() prints ${currVal}.`,
        notice:
          iterationCount === 1 && !evaluateComparison(config.startValue, config.operator, config.endValue)
            ? {
                type: 'info',
                text: `Notice! Even though ${config.startValue} ${config.operator} ${config.endValue} is FALSE, do-while runs its body at least once.`,
              }
            : undefined,
        status: 'running',
        passNumber,
        innerPassNumber: 0,
      });

      // Update
      const { next, overflow } = applyUpdate(currVal, config.direction, config.stepValue);
      if (overflow) {
        haltedBySafety = true;
        haltedReason = `32-bit signed int overflow detected when computing ${updateExpr} from ${currVal}.`;
        pushStep({
          phase: 'halt-safety',
          operationLabel: 'Int32 Overflow Halt',
          activeLine: code.spans.update.line,
          subHighlight: withKind(code.spans.update, 'error'),
          flowchartNode: 'end',
          flowchartEdge: 'body->update',
          outerVar: v,
          outerPrev: currVal,
          outerCurr: next,
          innerVar: null,
          innerPrev: null,
          innerCurr: null,
          conditionEval: null,
          iterationCount,
          innerIterationCount: 0,
          outputDelta: '',
          cumulativeOutput,
          explanation: haltedReason,
          notice: { type: 'danger', text: haltedReason },
          status: 'halted',
          passNumber,
          innerPassNumber: 0,
        });
        break;
      }

      prevVal = currVal;
      currVal = next;
      pushStep({
        phase: 'update',
        operationLabel: 'Update Variable',
        activeLine: code.spans.update.line,
        subHighlight: code.spans.update,
        flowchartNode: 'update',
        flowchartEdge: 'body->update',
        outerVar: v,
        outerPrev: prevVal,
        outerCurr: currVal,
        innerVar: null,
        innerPrev: null,
        innerCurr: null,
        conditionEval: null,
        iterationCount,
        innerIterationCount: 0,
        outputDelta: '',
        cumulativeOutput,
        explanation: `Execute ${updateExpr}: ${v} changes from ${prevVal} to ${currVal}.`,
        status: 'running',
        passNumber,
        innerPassNumber: 0,
      });

      // Condition Check (Post-Test)
      const condResult = evaluateComparison(currVal, config.operator, config.endValue);
      const substituted = `${currVal} ${config.operator} ${config.endValue}`;
      pushStep({
        phase: 'condition',
        operationLabel: condResult ? 'Condition Check (TRUE)' : 'Condition Check (FALSE)',
        activeLine: code.spans.condition.line,
        subHighlight: withKind(code.spans.condition, condResult ? 'condition-true' : 'condition-false'),
        flowchartNode: 'condition',
        flowchartEdge: 'update->cond',
        outerVar: v,
        outerPrev: prevVal,
        outerCurr: currVal,
        innerVar: null,
        innerPrev: null,
        innerCurr: null,
        conditionEval: {
          variableName: v,
          variableValue: currVal,
          rawExpression: condExpr,
          substitutedExpression: substituted,
          result: condResult,
          scope: 'outer',
        },
        iterationCount,
        innerIterationCount: 0,
        outputDelta: '',
        cumulativeOutput,
        explanation: condResult
          ? `Check post-test condition: ${substituted} is TRUE. Loop jumps back to the top of the do { ... } body.`
          : `Check post-test condition: ${substituted} is FALSE. Exit the do-while loop.`,
        status: 'running',
        passNumber,
        innerPassNumber: 0,
      });

      if (!condResult) {
        pushStep({
          phase: 'end',
          operationLabel: 'Loop Terminated',
          activeLine: code.spans.end.line,
          subHighlight: code.spans.end,
          flowchartNode: 'end',
          flowchartEdge: 'cond->end',
          outerVar: v,
          outerPrev: prevVal,
          outerCurr: currVal,
          innerVar: null,
          innerPrev: null,
          innerCurr: null,
          conditionEval: null,
          iterationCount,
          innerIterationCount: 0,
          outputDelta: '',
          cumulativeOutput,
          explanation: `Loop finished after ${iterationCount} iteration${iterationCount === 1 ? '' : 's'}. Program returns 0.`,
          status: 'completed',
          passNumber,
          innerPassNumber: 0,
        });
        break;
      }

      passNumber += 1;
      fromEdge = 'cond->body';
    }
  } else {
    // Pre-test loop ('for' or 'while'): Condition -> (TRUE: Body -> Update -> Condition | FALSE: End)
    let condFromEdge = 'init->cond';
    while (true) {
      if (steps.length >= config.maxSteps) {
        haltedBySafety = true;
        haltedReason = `Safety Guard triggered after ${config.maxSteps} steps to prevent an infinite loop.`;
        pushStep({
          phase: 'halt-safety',
          operationLabel: 'Safety Guard Halt',
          activeLine: code.spans.condition.line,
          subHighlight: withKind(code.spans.condition, 'error'),
          flowchartNode: 'end',
          flowchartEdge: 'cond->end',
          outerVar: v,
          outerPrev: prevVal,
          outerCurr: currVal,
          innerVar: null,
          innerPrev: null,
          innerCurr: null,
          conditionEval: null,
          iterationCount,
          innerIterationCount: 0,
          outputDelta: '',
          cumulativeOutput,
          explanation: haltedReason,
          notice: {
            type: 'danger',
            text: `Infinite loop prevented! Execution halted safely at ${config.maxSteps} steps.`,
          },
          status: 'halted',
          passNumber,
          innerPassNumber: 0,
        });
        break;
      }

      // Condition Check
      const condResult = evaluateComparison(currVal, config.operator, config.endValue);
      const substituted = `${currVal} ${config.operator} ${config.endValue}`;
      pushStep({
        phase: 'condition',
        operationLabel: condResult ? 'Condition Check (TRUE)' : 'Condition Check (FALSE)',
        activeLine: code.spans.condition.line,
        subHighlight: withKind(code.spans.condition, condResult ? 'condition-true' : 'condition-false'),
        flowchartNode: 'condition',
        flowchartEdge: condFromEdge,
        outerVar: v,
        outerPrev: prevVal,
        outerCurr: currVal,
        innerVar: null,
        innerPrev: null,
        innerCurr: null,
        conditionEval: {
          variableName: v,
          variableValue: currVal,
          rawExpression: condExpr,
          substitutedExpression: substituted,
          result: condResult,
          scope: 'outer',
        },
        iterationCount,
        innerIterationCount: 0,
        outputDelta: '',
        cumulativeOutput,
        explanation: condResult
          ? `Evaluate ${condExpr}: substitute ${v} = ${currVal} → ${substituted} is TRUE. Enter the loop body.`
          : `Evaluate ${condExpr}: substitute ${v} = ${currVal} → ${substituted} is FALSE. Exit the loop immediately.`,
        notice:
          !condResult && iterationCount === 0
            ? {
                type: 'warning',
                text: `Condition was FALSE on the very first check! This pre-test ${loopType} loop executes 0 iterations.`,
              }
            : undefined,
        status: 'running',
        passNumber,
        innerPassNumber: 0,
      });

      if (!condResult) {
        pushStep({
          phase: 'end',
          operationLabel: 'Loop Terminated',
          activeLine: code.spans.end.line,
          subHighlight: code.spans.end,
          flowchartNode: 'end',
          flowchartEdge: 'cond->end',
          outerVar: v,
          outerPrev: prevVal,
          outerCurr: currVal,
          innerVar: null,
          innerPrev: null,
          innerCurr: null,
          conditionEval: null,
          iterationCount,
          innerIterationCount: 0,
          outputDelta: '',
          cumulativeOutput,
          explanation: `Loop finished after ${iterationCount} iteration${iterationCount === 1 ? '' : 's'}. Program returns 0.`,
          status: 'completed',
          passNumber,
          innerPassNumber: 0,
        });
        break;
      }

      // Body
      iterationCount += 1;
      const delta = `${currVal}\n`;
      cumulativeOutput += delta;
      pushStep({
        phase: 'body',
        operationLabel: 'Loop Body (printf)',
        activeLine: code.spans.body.line,
        subHighlight: code.spans.body,
        flowchartNode: 'body',
        flowchartEdge: 'cond->body',
        outerVar: v,
        outerPrev: prevVal,
        outerCurr: currVal,
        innerVar: null,
        innerPrev: null,
        innerCurr: null,
        conditionEval: null,
        iterationCount,
        innerIterationCount: 0,
        outputDelta: delta,
        cumulativeOutput,
        explanation: `Execute loop body (iteration #${iterationCount}): printf("%d\\n", ${v}) outputs ${currVal}.`,
        status: 'running',
        passNumber,
        innerPassNumber: 0,
      });

      // Update
      const { next, overflow } = applyUpdate(currVal, config.direction, config.stepValue);
      if (overflow) {
        haltedBySafety = true;
        haltedReason = `32-bit signed int overflow detected when computing ${updateExpr} from ${currVal}.`;
        pushStep({
          phase: 'halt-safety',
          operationLabel: 'Int32 Overflow Halt',
          activeLine: code.spans.update.line,
          subHighlight: withKind(code.spans.update, 'error'),
          flowchartNode: 'end',
          flowchartEdge: 'body->update',
          outerVar: v,
          outerPrev: currVal,
          outerCurr: next,
          innerVar: null,
          innerPrev: null,
          innerCurr: null,
          conditionEval: null,
          iterationCount,
          innerIterationCount: 0,
          outputDelta: '',
          cumulativeOutput,
          explanation: haltedReason,
          notice: { type: 'danger', text: haltedReason },
          status: 'halted',
          passNumber,
          innerPassNumber: 0,
        });
        break;
      }

      prevVal = currVal;
      currVal = next;
      pushStep({
        phase: 'update',
        operationLabel: 'Update Variable',
        activeLine: code.spans.update.line,
        subHighlight: code.spans.update,
        flowchartNode: 'update',
        flowchartEdge: 'body->update',
        outerVar: v,
        outerPrev: prevVal,
        outerCurr: currVal,
        innerVar: null,
        innerPrev: null,
        innerCurr: null,
        conditionEval: null,
        iterationCount,
        innerIterationCount: 0,
        outputDelta: '',
        cumulativeOutput,
        explanation: `Execute ${updateExpr}: ${v} updates from ${prevVal} to ${currVal}, then loops back to check ${condExpr}.`,
        status: 'running',
        passNumber,
        innerPassNumber: 0,
      });

      passNumber += 1;
      condFromEdge = 'update->cond';
    }
  }

  return {
    loopType,
    config,
    code,
    steps,
    totalIterations: iterationCount,
    haltedBySafety,
    haltedReason,
    exitCode: haltedBySafety ? 1 : 0,
    finalOutput: cumulativeOutput,
  };
}

function simulateNestedFor(config: LoopConfig): SimulationResult {
  const code = generateCCode('nested-for', config);
  const steps: ExecutionStep[] = [];
  const ov = config.variableName;
  const iv = config.innerVariableName;
  const outerCondExpr = code.expressions.outerCondition;
  const outerUpdateExpr = code.expressions.outerUpdate;
  const innerCondExpr = code.expressions.innerCondition ?? `${iv} ${config.innerOperator} ${config.innerEndValue}`;
  const innerUpdateExpr = code.expressions.innerUpdate ?? formatUpdateExpression(iv, config.innerDirection, config.innerStepValue);

  let outerPrev: number | null = null;
  let outerCurr: number | null = null;
  let innerPrev: number | null = null;
  let innerCurr: number | null = null;
  let outerIterations = 0;
  let innerTotalIterations = 0;
  let cumulativeOutput = '';
  let passNumber = 0;
  let innerPassNumber = 0;
  let haltedBySafety = false;
  let haltedReason: string | null = null;

  const pushStep = (step: Omit<ExecutionStep, 'stepIndex'>) => {
    steps.push({ ...step, stepIndex: steps.length });
  };

  const checkSafety = (): boolean => {
    if (steps.length >= config.maxSteps) {
      haltedBySafety = true;
      haltedReason = `Safety Guard triggered after ${config.maxSteps} steps to prevent an infinite nested loop.`;
      pushStep({
        phase: 'halt-safety',
        operationLabel: 'Safety Guard Halt',
        activeLine: code.spans.condition.line,
        subHighlight: withKind(code.spans.condition, 'error'),
        flowchartNode: 'end',
        flowchartEdge: 'outer-cond->end',
        outerVar: ov,
        outerPrev,
        outerCurr,
        innerVar: iv,
        innerPrev,
        innerCurr,
        conditionEval: null,
        iterationCount: outerIterations,
        innerIterationCount: innerTotalIterations,
        outputDelta: '',
        cumulativeOutput,
        explanation: haltedReason,
        notice: {
          type: 'danger',
          text: `Infinite loop prevented! Execution halted safely at ${config.maxSteps} steps.`,
        },
        status: 'halted',
        passNumber,
        innerPassNumber,
      });
      return true;
    }
    return false;
  };

  // Step 0: Start
  pushStep({
    phase: 'start',
    operationLabel: 'Program Start',
    activeLine: code.spans.start.line,
    subHighlight: code.spans.start,
    flowchartNode: 'start',
    flowchartEdge: null,
    outerVar: ov,
    outerPrev: null,
    outerCurr: null,
    innerVar: iv,
    innerPrev: null,
    innerCurr: null,
    conditionEval: null,
    iterationCount: 0,
    innerIterationCount: 0,
    outputDelta: '',
    cumulativeOutput: '',
    explanation: `Execution begins at main(). The outer loop (${ov}) controls rows, and the inner loop (${iv}) resets completely on every outer pass.`,
    status: 'ready',
    passNumber: 0,
    innerPassNumber: 0,
  });

  // Step 1: Outer Init
  outerCurr = config.startValue;
  passNumber = 1;
  pushStep({
    phase: 'init',
    operationLabel: `Outer Init (${ov})`,
    activeLine: code.spans.init.line,
    subHighlight: code.spans.init,
    flowchartNode: 'outer-init',
    flowchartEdge: 'start->outer-init',
    outerVar: ov,
    outerPrev: null,
    outerCurr,
    innerVar: iv,
    innerPrev: null,
    innerCurr: null,
    conditionEval: null,
    iterationCount: 0,
    innerIterationCount: 0,
    outputDelta: '',
    cumulativeOutput: '',
    explanation: `Initialize outer loop variable ${ov} = ${outerCurr}. This runs once at the start.`,
    status: 'running',
    passNumber,
    innerPassNumber: 0,
  });

  let outerCondEdge = 'outer-init->outer-cond';
  outerLoop: while (true) {
    if (checkSafety()) break;

    const outerCondRes = evaluateComparison(outerCurr, config.operator, config.endValue);
    const outerSub = `${outerCurr} ${config.operator} ${config.endValue}`;
    pushStep({
      phase: 'condition',
      operationLabel: outerCondRes ? `Outer Condition (${ov}) TRUE` : `Outer Condition (${ov}) FALSE`,
      activeLine: code.spans.condition.line,
      subHighlight: withKind(code.spans.condition, outerCondRes ? 'condition-true' : 'condition-false'),
      flowchartNode: 'outer-cond',
      flowchartEdge: outerCondEdge,
      outerVar: ov,
      outerPrev,
      outerCurr,
      innerVar: iv,
      innerPrev,
      innerCurr,
      conditionEval: {
        variableName: ov,
        variableValue: outerCurr,
        rawExpression: outerCondExpr,
        substitutedExpression: outerSub,
        result: outerCondRes,
        scope: 'outer',
      },
      iterationCount: outerIterations,
      innerIterationCount: innerTotalIterations,
      outputDelta: '',
      cumulativeOutput,
      explanation: outerCondRes
        ? `Outer check: ${outerSub} is TRUE. Enter outer pass #${passNumber} and initialize inner loop (${iv}).`
        : `Outer check: ${outerSub} is FALSE. Exit the nested loop completely.`,
      status: 'running',
      passNumber,
      innerPassNumber: 0,
    });

    if (!outerCondRes) {
      pushStep({
        phase: 'end',
        operationLabel: 'Program Completed',
        activeLine: code.spans.end.line,
        subHighlight: code.spans.end,
        flowchartNode: 'end',
        flowchartEdge: 'outer-cond->end',
        outerVar: ov,
        outerPrev,
        outerCurr,
        innerVar: iv,
        innerPrev,
        innerCurr,
        conditionEval: null,
        iterationCount: outerIterations,
        innerIterationCount: innerTotalIterations,
        outputDelta: '',
        cumulativeOutput,
        explanation: `Nested loop finished: ${outerIterations} outer row${outerIterations === 1 ? '' : 's'} and ${innerTotalIterations} inner cell${innerTotalIterations === 1 ? '' : 's'} executed. Program returns 0.`,
        status: 'completed',
        passNumber,
        innerPassNumber: 0,
      });
      break;
    }

    outerIterations += 1;

    // Inner Init (Resets every outer pass!)
    innerPrev = innerCurr;
    innerCurr = config.innerStartValue;
    innerPassNumber = 1;
    pushStep({
      phase: 'inner-init',
      operationLabel: `Inner Init (${iv} Resets!)`,
      activeLine: code.spans.innerInit!.line,
      subHighlight: code.spans.innerInit!,
      flowchartNode: 'inner-init',
      flowchartEdge: 'outer-cond->inner-init',
      outerVar: ov,
      outerPrev,
      outerCurr,
      innerVar: iv,
      innerPrev,
      innerCurr,
      conditionEval: null,
      iterationCount: outerIterations,
      innerIterationCount: innerTotalIterations,
      outputDelta: '',
      cumulativeOutput,
      explanation:
        outerIterations === 1
          ? `Initialize inner variable ${iv} = ${innerCurr} for outer row ${ov} = ${outerCurr}.`
          : `Inner loop RESETS! ${iv} is re-initialized back to ${innerCurr} for the new outer pass (${ov} = ${outerCurr}).`,
      notice:
        outerIterations > 1
          ? {
              type: 'info',
              text: `Key nested loop concept: ${iv} resets back to ${innerCurr} every time outer variable ${ov} advances!`,
            }
          : undefined,
      status: 'running',
      passNumber,
      innerPassNumber,
    });

    let innerCondEdge = 'inner-init->inner-cond';
    while (true) {
      if (checkSafety()) break outerLoop;

      const innerBoundVal = config.innerBoundMode === 'outer' ? outerCurr : config.innerEndValue;
      const innerCondRes = evaluateComparison(innerCurr, config.innerOperator, innerBoundVal);
      const innerSub = `${innerCurr} ${config.innerOperator} ${innerBoundVal}`;

      pushStep({
        phase: 'inner-condition',
        operationLabel: innerCondRes ? `Inner Condition (${iv}) TRUE` : `Inner Condition (${iv}) FALSE`,
        activeLine: code.spans.innerCondition!.line,
        subHighlight: withKind(code.spans.innerCondition!, innerCondRes ? 'condition-true' : 'condition-false'),
        flowchartNode: 'inner-cond',
        flowchartEdge: innerCondEdge,
        outerVar: ov,
        outerPrev,
        outerCurr,
        innerVar: iv,
        innerPrev,
        innerCurr,
        conditionEval: {
          variableName: iv,
          variableValue: innerCurr,
          rawExpression: innerCondExpr,
          substitutedExpression: innerSub,
          result: innerCondRes,
          scope: 'inner',
        },
        iterationCount: outerIterations,
        innerIterationCount: innerTotalIterations,
        outputDelta: '',
        cumulativeOutput,
        explanation: innerCondRes
          ? `Inner check (${innerCondExpr}): ${innerSub} is TRUE. Execute inner printf() with ${ov}=${outerCurr}, ${iv}=${innerCurr}.`
          : `Inner check (${innerCondExpr}): ${innerSub} is FALSE. Inner loop finishes for ${ov}=${outerCurr}; print newline and advance outer ${ov}.`,
        status: 'running',
        passNumber,
        innerPassNumber,
      });

      if (!innerCondRes) {
        break;
      }

      // Inner Body
      innerTotalIterations += 1;
      const cellDelta = formatNestedOutput(config, outerCurr, innerCurr);
      cumulativeOutput += cellDelta;
      pushStep({
        phase: 'inner-body',
        operationLabel: 'Inner Body (printf)',
        activeLine: code.spans.innerBody!.line,
        subHighlight: code.spans.innerBody!,
        flowchartNode: 'inner-body',
        flowchartEdge: 'inner-cond->inner-body',
        outerVar: ov,
        outerPrev,
        outerCurr,
        innerVar: iv,
        innerPrev,
        innerCurr,
        conditionEval: null,
        iterationCount: outerIterations,
        innerIterationCount: innerTotalIterations,
        outputDelta: cellDelta,
        cumulativeOutput,
        explanation: `Inner body executes with ${ov} = ${outerCurr}, ${iv} = ${innerCurr} → outputs "${cellDelta.trim()}".`,
        status: 'running',
        passNumber,
        innerPassNumber,
      });

      // Inner Update
      const innerUpd = applyUpdate(innerCurr, config.innerDirection, config.innerStepValue);
      if (innerUpd.overflow) {
        haltedBySafety = true;
        haltedReason = `32-bit signed int overflow on inner update ${innerUpdateExpr}.`;
        pushStep({
          phase: 'halt-safety',
          operationLabel: 'Int32 Overflow Halt',
          activeLine: code.spans.innerUpdate!.line,
          subHighlight: withKind(code.spans.innerUpdate!, 'error'),
          flowchartNode: 'end',
          flowchartEdge: 'inner-body->inner-update',
          outerVar: ov,
          outerPrev,
          outerCurr,
          innerVar: iv,
          innerPrev: innerCurr,
          innerCurr: innerUpd.next,
          conditionEval: null,
          iterationCount: outerIterations,
          innerIterationCount: innerTotalIterations,
          outputDelta: '',
          cumulativeOutput,
          explanation: haltedReason,
          notice: { type: 'danger', text: haltedReason },
          status: 'halted',
          passNumber,
          innerPassNumber,
        });
        break outerLoop;
      }

      innerPrev = innerCurr;
      innerCurr = innerUpd.next;
      pushStep({
        phase: 'inner-update',
        operationLabel: `Inner Update (${innerUpdateExpr})`,
        activeLine: code.spans.innerUpdate!.line,
        subHighlight: code.spans.innerUpdate!,
        flowchartNode: 'inner-update',
        flowchartEdge: 'inner-body->inner-update',
        outerVar: ov,
        outerPrev,
        outerCurr,
        innerVar: iv,
        innerPrev,
        innerCurr,
        conditionEval: null,
        iterationCount: outerIterations,
        innerIterationCount: innerTotalIterations,
        outputDelta: '',
        cumulativeOutput,
        explanation: `Execute inner update ${innerUpdateExpr}: ${iv} changes from ${innerPrev} to ${innerCurr} (outer ${ov} stays ${outerCurr}).`,
        status: 'running',
        passNumber,
        innerPassNumber,
      });

      innerPassNumber += 1;
      innerCondEdge = 'inner-update->inner-cond';
    }

    // Newline printf("\n")
    cumulativeOutput += '\n';
    pushStep({
      phase: 'newline',
      operationLabel: 'Row Newline (\\n)',
      activeLine: code.spans.newline!.line,
      subHighlight: code.spans.newline!,
      flowchartNode: 'outer-update',
      flowchartEdge: 'inner-cond->outer-update',
      outerVar: ov,
      outerPrev,
      outerCurr,
      innerVar: iv,
      innerPrev,
      innerCurr,
      conditionEval: null,
      iterationCount: outerIterations,
      innerIterationCount: innerTotalIterations,
      outputDelta: '\n',
      cumulativeOutput,
      explanation: `Inner loop completed for row ${ov} = ${outerCurr}. printf("\\n") moves the cursor to the next line.`,
      status: 'running',
      passNumber,
      innerPassNumber,
    });

    // Outer Update
    const outerUpd = applyUpdate(outerCurr, config.direction, config.stepValue);
    if (outerUpd.overflow) {
      haltedBySafety = true;
      haltedReason = `32-bit signed int overflow on outer update ${outerUpdateExpr}.`;
      pushStep({
        phase: 'halt-safety',
        operationLabel: 'Int32 Overflow Halt',
        activeLine: code.spans.update.line,
        subHighlight: withKind(code.spans.update, 'error'),
        flowchartNode: 'end',
        flowchartEdge: 'outer-update->outer-cond',
        outerVar: ov,
        outerPrev: outerCurr,
        outerCurr: outerUpd.next,
        innerVar: iv,
        innerPrev,
        innerCurr,
        conditionEval: null,
        iterationCount: outerIterations,
        innerIterationCount: innerTotalIterations,
        outputDelta: '',
        cumulativeOutput,
        explanation: haltedReason,
        notice: { type: 'danger', text: haltedReason },
        status: 'halted',
        passNumber,
        innerPassNumber,
      });
      break;
    }

    outerPrev = outerCurr;
    outerCurr = outerUpd.next;
    pushStep({
      phase: 'update',
      operationLabel: `Outer Update (${outerUpdateExpr})`,
      activeLine: code.spans.update.line,
      subHighlight: code.spans.update,
      flowchartNode: 'outer-update',
      flowchartEdge: 'inner-cond->outer-update',
      outerVar: ov,
      outerPrev,
      outerCurr,
      innerVar: iv,
      innerPrev,
      innerCurr,
      conditionEval: null,
      iterationCount: outerIterations,
      innerIterationCount: innerTotalIterations,
      outputDelta: '',
      cumulativeOutput,
      explanation: `Execute outer update ${outerUpdateExpr}: ${ov} advances from ${outerPrev} to ${outerCurr}, then loops back to check ${outerCondExpr}.`,
      status: 'running',
      passNumber,
      innerPassNumber,
    });

    passNumber += 1;
    outerCondEdge = 'outer-update->outer-cond';
  }

  return {
    loopType: 'nested-for',
    config,
    code,
    steps,
    totalIterations: innerTotalIterations,
    haltedBySafety,
    haltedReason,
    exitCode: haltedBySafety ? 1 : 0,
    finalOutput: cumulativeOutput,
  };
}

export interface ComparisonSimulations {
  forSim: SimulationResult;
  whileSim: SimulationResult;
  doWhileSim: SimulationResult;
  maxSteps: number;
}

export function simulateComparison(config: LoopConfig): ComparisonSimulations {
  const forSim = simulateLoop('for', config);
  const whileSim = simulateLoop('while', config);
  const doWhileSim = simulateLoop('do-while', config);
  const maxSteps = Math.max(forSim.steps.length, whileSim.steps.length, doWhileSim.steps.length);
  return { forSim, whileSim, doWhileSim, maxSteps };
}
