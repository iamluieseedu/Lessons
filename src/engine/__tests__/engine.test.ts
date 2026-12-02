import { describe, it, expect } from 'vitest';
import {
  DEFAULT_LOOP_CONFIG,
  buildTransitionTable,
  generateCCode,
  simulateComparison,
  simulateLoop,
  validateLoopConfig,
} from '@/engine';

describe('C Loop Simulation Engine', () => {
  it('executes exact step sequence for a standard for loop (1..3)', () => {
    const cfg = { ...DEFAULT_LOOP_CONFIG, startValue: 1, endValue: 3 };
    const sim = simulateLoop('for', cfg);

    expect(sim.totalIterations).toBe(3);
    expect(sim.finalOutput).toBe('1\n2\n3\n');
    expect(sim.haltedBySafety).toBe(false);

    const phases = sim.steps.map((s) => s.phase);
    expect(phases).toEqual([
      'start',
      'init',
      'condition', 'body', 'update',
      'condition', 'body', 'update',
      'condition', 'body', 'update',
      'condition',
      'end',
    ]);
  });

  it('highlights ONLY individual sub-expressions on the for header, never the whole line', () => {
    const cfg = { ...DEFAULT_LOOP_CONFIG, variableName: 'i', startValue: 1, endValue: 5 };
    const code = generateCCode('for', cfg);
    const forLine = code.lines[code.spans.init.line - 1].text;

    expect(forLine.slice(code.spans.init.startCol, code.spans.init.endCol)).toBe('int i = 1');
    expect(forLine.slice(code.spans.condition.startCol, code.spans.condition.endCol)).toBe('i <= 5');
    expect(forLine.slice(code.spans.update.startCol, code.spans.update.endCol)).toBe('i++');
    expect(code.spans.init.line).toBe(code.spans.condition.line);
    expect(code.spans.condition.line).toBe(code.spans.update.line);
  });

  it('executes while and do-while correctly when condition is initially FALSE (start=6, i<=5)', () => {
    const cfg = { ...DEFAULT_LOOP_CONFIG, startValue: 6, operator: '<=' as const, endValue: 5 };
    const cmp = simulateComparison(cfg);

    expect(cmp.forSim.totalIterations).toBe(0);
    expect(cmp.forSim.finalOutput).toBe('');

    expect(cmp.whileSim.totalIterations).toBe(0);
    expect(cmp.whileSim.finalOutput).toBe('');

    expect(cmp.doWhileSim.totalIterations).toBe(1);
    expect(cmp.doWhileSim.finalOutput).toBe('6\n');
    expect(cmp.doWhileSim.steps.map((s) => s.phase)).toEqual([
      'start',
      'init',
      'body',
      'update',
      'condition',
      'end',
    ]);
  });

  it('executes nested-for (i, j) resetting j on each outer pass and supports j <= i right triangle', () => {
    const cfg = {
      ...DEFAULT_LOOP_CONFIG,
      startValue: 1,
      endValue: 3,
      innerVariableName: 'j',
      innerStartValue: 1,
      innerOperator: '<=' as const,
      innerBoundMode: 'outer' as const,
      nestedPrintPattern: 'stars' as const,
    };
    const sim = simulateLoop('nested-for', cfg);

    // 1 + 2 + 3 = 6 stars across 3 rows
    expect(sim.totalIterations).toBe(6);
    expect(sim.finalOutput).toBe('* \n* * \n* * * \n');

    // Verify inner-init runs 3 times (resetting j back to 1 each outer pass)
    const innerInits = sim.steps.filter((s) => s.phase === 'inner-init');
    expect(innerInits).toHaveLength(3);
    expect(innerInits.every((s) => s.innerCurr === 1)).toBe(true);
  });

  it('builds dynamic Transition Table of Looping for single and nested loops', () => {
    const singleCfg = { ...DEFAULT_LOOP_CONFIG, variableName: 'n', startValue: 10, operator: '>=' as const, endValue: 8, direction: 'dec' as const, stepValue: 1 };
    const singleSim = simulateLoop('for', singleCfg);
    const singleTable = buildTransitionTable(singleSim, singleSim.steps.length - 1);

    expect(singleTable.kind).toBe('single');
    expect(singleTable.headers).toEqual(['n = 10', 'n >= 8', 'True or False?', 'n--']);
    expect(singleTable.singleRows).toHaveLength(4); // 10, 9, 8, 7(FALSE)
    expect(singleTable.singleRows[0].booleanResult).toBe('TRUE');
    expect(singleTable.singleRows[0].updateValue).toBe('9');
    expect(singleTable.singleRows[3].booleanResult).toBe('FALSE');
    expect(singleTable.singleRows[3].updateValue).toBe('Exit Loop');

    const nestedCfg = {
      ...DEFAULT_LOOP_CONFIG,
      startValue: 1,
      endValue: 2,
      innerVariableName: 'j',
      innerStartValue: 1,
      innerEndValue: 2,
      innerBoundMode: 'fixed' as const,
    };
    const nestedSim = simulateLoop('nested-for', nestedCfg);
    const nestedTable = buildTransitionTable(nestedSim, nestedSim.steps.length - 1);

    expect(nestedTable.kind).toBe('nested');
    expect(nestedTable.headers).toEqual([
      'i = 1',
      'i <= 2',
      'Outer T/F?',
      'j = 1',
      'j <= 2',
      'Inner T/F?',
      'j++',
      'i++',
    ]);
    const lastRow = nestedTable.nestedRows[nestedTable.nestedRows.length - 1];
    expect(lastRow.outerBool).toBe('FALSE');
    expect(lastRow.outerUpdate).toBe('Exit Loop');
  });

  it('validates reserved keywords, duplicate nested variables, and halts infinite loops safely', () => {
    const badKeyword = validateLoopConfig({ ...DEFAULT_LOOP_CONFIG, variableName: 'while' }, 'for');
    expect(badKeyword.valid).toBe(false);

    const dupNested = validateLoopConfig({ ...DEFAULT_LOOP_CONFIG, variableName: 'i', innerVariableName: 'i' }, 'nested-for');
    expect(dupNested.valid).toBe(false);

    const infiniteCfg = { ...DEFAULT_LOOP_CONFIG, startValue: 1, operator: '<=' as const, endValue: 5, direction: 'dec' as const, stepValue: 1, maxSteps: 20 };
    const val = validateLoopConfig(infiniteCfg, 'while');
    expect(val.valid).toBe(true);
    expect(val.infiniteLoopRisk).toBe(true);

    const sim = simulateLoop('while', infiniteCfg);
    expect(sim.haltedBySafety).toBe(true);
    expect(sim.exitCode).toBe(1);
    expect(sim.steps[sim.steps.length - 1].phase).toBe('halt-safety');
  });
});
