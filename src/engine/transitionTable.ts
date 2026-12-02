import {
  SimulationResult,
  TransitionRowNested,
  TransitionRowSingle,
  TransitionTableData,
} from './types';

export function buildTransitionTable(
  simulation: SimulationResult,
  currentStepIndex: number
): TransitionTableData {
  const clampedIndex = Math.max(0, Math.min(currentStepIndex, simulation.steps.length - 1));
  const expr = simulation.code.expressions;

  if (simulation.loopType === 'nested-for') {
    return buildNestedTransitionTable(simulation, clampedIndex);
  }

  const headers = [
    expr.outerInit,
    expr.outerCondition,
    'True or False?',
    expr.outerUpdate,
  ];

  const rows: TransitionRowSingle[] = [];
  const isDoWhile = simulation.loopType === 'do-while';

  for (let idx = 0; idx <= clampedIndex; idx++) {
    const step = simulation.steps[idx];

    if (step.phase === 'init') {
      rows.push({
        rowId: `pass-${step.passNumber}`,
        passNumber: step.passNumber,
        stepIndex: idx,
        varValue: String(step.outerCurr ?? ''),
        substitutedCondition: '…',
        booleanResult: '…',
        updateValue: '…',
        outputValue: '…',
        isActive: false,
        isCompleted: false,
      });
    } else if (step.phase === 'condition') {
      let currentRow = rows[rows.length - 1];
      if (!currentRow || currentRow.passNumber !== step.passNumber) {
        currentRow = {
          rowId: `pass-${step.passNumber}`,
          passNumber: step.passNumber,
          stepIndex: idx,
          varValue: String(step.outerCurr ?? ''),
          substitutedCondition: '…',
          booleanResult: '…',
          updateValue: '…',
          outputValue: '…',
          isActive: false,
          isCompleted: false,
        };
        rows.push(currentRow);
      }

      if (step.conditionEval) {
        currentRow.substitutedCondition = step.conditionEval.substitutedExpression;
        currentRow.booleanResult = step.conditionEval.result ? 'TRUE' : 'FALSE';
        if (!step.conditionEval.result) {
          if (!isDoWhile) {
            currentRow.updateValue = 'Exit Loop';
            if (currentRow.outputValue === '…') currentRow.outputValue = '—';
          } else {
            // In do-while, update already happened in this pass; append exit indicator
            currentRow.updateValue = `${currentRow.updateValue} → Exit Loop`;
          }
          currentRow.isCompleted = true;
        }
      }
      currentRow.stepIndex = idx;
    } else if (step.phase === 'body') {
      let currentRow = rows[rows.length - 1];
      if (!currentRow || currentRow.passNumber !== step.passNumber) {
        currentRow = {
          rowId: `pass-${step.passNumber}`,
          passNumber: step.passNumber,
          stepIndex: idx,
          varValue: String(step.outerCurr ?? ''),
          substitutedCondition: '…',
          booleanResult: '…',
          updateValue: '…',
          outputValue: '…',
          isActive: false,
          isCompleted: false,
        };
        rows.push(currentRow);
      }
      currentRow.outputValue = step.outputDelta.trim() || '—';
      currentRow.stepIndex = idx;
    } else if (step.phase === 'update') {
      const currentRow = rows[rows.length - 1];
      if (currentRow) {
        currentRow.updateValue = String(step.outerCurr ?? '');
        currentRow.stepIndex = idx;
        if (!isDoWhile) {
          currentRow.isCompleted = true;
        }
      }
    } else if (step.phase === 'halt-safety') {
      const currentRow = rows[rows.length - 1];
      if (currentRow) {
        currentRow.updateValue = 'Halted (Safety)';
        currentRow.isCompleted = true;
        currentRow.stepIndex = idx;
      }
    }
  }

  // Mark active row
  if (rows.length > 0) {
    const last = rows[rows.length - 1];
    const currStep = simulation.steps[clampedIndex];
    if (currStep && currStep.phase !== 'start' && currStep.phase !== 'end') {
      last.isActive = true;
    }
  }

  return {
    kind: 'single',
    headers,
    singleRows: rows,
    nestedRows: [],
  };
}

function buildNestedTransitionTable(
  simulation: SimulationResult,
  clampedIndex: number
): TransitionTableData {
  const expr = simulation.code.expressions;
  const headers = [
    expr.outerInit,
    expr.outerCondition,
    'Outer T/F?',
    expr.innerInit ?? 'j = 1',
    expr.innerCondition ?? 'j <= 3',
    'Inner T/F?',
    expr.innerUpdate ?? 'j++',
    expr.outerUpdate,
  ];

  const rows: TransitionRowNested[] = [];
  let activeOuterVal = '';
  let activeOuterCond = '…';
  let activeOuterBool: 'TRUE' | 'FALSE' | '…' = '…';

  for (let idx = 0; idx <= clampedIndex; idx++) {
    const step = simulation.steps[idx];

    if (step.phase === 'init') {
      activeOuterVal = String(step.outerCurr ?? '');
      activeOuterCond = '…';
      activeOuterBool = '…';
    } else if (step.phase === 'condition') {
      activeOuterVal = String(step.outerCurr ?? '');
      activeOuterCond = step.conditionEval?.substitutedExpression ?? '…';
      activeOuterBool = step.conditionEval?.result ? 'TRUE' : 'FALSE';

      if (!step.conditionEval?.result) {
        // Outer loop exits
        rows.push({
          rowId: `nested-exit-${idx}`,
          stepIndex: idx,
          outerValue: activeOuterVal,
          outerCondition: activeOuterCond,
          outerBool: 'FALSE',
          innerValue: '—',
          innerCondition: '—',
          innerBool: '—',
          innerUpdate: '—',
          outerUpdate: 'Exit Loop',
          outputValue: '—',
          isActive: false,
          isCompleted: true,
        });
      }
    } else if (step.phase === 'inner-init') {
      rows.push({
        rowId: `nested-${step.passNumber}-${step.innerPassNumber}-${idx}`,
        stepIndex: idx,
        outerValue: activeOuterVal,
        outerCondition: activeOuterCond,
        outerBool: activeOuterBool,
        innerValue: String(step.innerCurr ?? ''),
        innerCondition: '…',
        innerBool: '…',
        innerUpdate: '…',
        outerUpdate: '—',
        outputValue: '…',
        isActive: false,
        isCompleted: false,
      });
    } else if (step.phase === 'inner-condition') {
      let row = rows[rows.length - 1];
      if (!row || row.isCompleted) {
        row = {
          rowId: `nested-${step.passNumber}-${step.innerPassNumber}-${idx}`,
          stepIndex: idx,
          outerValue: activeOuterVal,
          outerCondition: activeOuterCond,
          outerBool: activeOuterBool,
          innerValue: String(step.innerCurr ?? ''),
          innerCondition: '…',
          innerBool: '…',
          innerUpdate: '…',
          outerUpdate: '—',
          outputValue: '…',
          isActive: false,
          isCompleted: false,
        };
        rows.push(row);
      }
      row.innerValue = String(step.innerCurr ?? '');
      row.innerCondition = step.conditionEval?.substitutedExpression ?? '…';
      row.innerBool = step.conditionEval?.result ? 'TRUE' : 'FALSE';
      row.stepIndex = idx;
      if (!step.conditionEval?.result) {
        row.innerUpdate = 'Exit Inner';
        row.outputValue = '\\n';
      }
    } else if (step.phase === 'inner-body') {
      const row = rows[rows.length - 1];
      if (row) {
        row.outputValue = step.outputDelta.trim() || '—';
        row.stepIndex = idx;
      }
    } else if (step.phase === 'inner-update') {
      const row = rows[rows.length - 1];
      if (row) {
        row.innerUpdate = String(step.innerCurr ?? '');
        row.outerUpdate = '—';
        row.isCompleted = true;
        row.stepIndex = idx;
      }
    } else if (step.phase === 'newline') {
      const row = rows[rows.length - 1];
      if (row) {
        row.outputValue = '\\n';
        row.stepIndex = idx;
      }
    } else if (step.phase === 'update') {
      const row = rows[rows.length - 1];
      if (row) {
        row.outerUpdate = String(step.outerCurr ?? '');
        row.isCompleted = true;
        row.stepIndex = idx;
      }
    } else if (step.phase === 'halt-safety') {
      const row = rows[rows.length - 1];
      if (row) {
        row.outerUpdate = 'Halted (Safety)';
        row.isCompleted = true;
        row.stepIndex = idx;
      }
    }
  }

  if (rows.length > 0) {
    const last = rows[rows.length - 1];
    const currStep = simulation.steps[clampedIndex];
    if (currStep && currStep.phase !== 'start' && currStep.phase !== 'end') {
      last.isActive = true;
    }
  }

  return {
    kind: 'nested',
    headers,
    singleRows: [],
    nestedRows: rows,
  };
}
