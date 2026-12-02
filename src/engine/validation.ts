import { ComparisonOp, LoopConfig, LoopType, UpdateDir, ValidationIssue, ValidationResult } from './types';

export const C_INT32_MIN = -2147483648;
export const C_INT32_MAX = 2147483647;

export const C_RESERVED_KEYWORDS = new Set<string>([
  'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do',
  'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if',
  'inline', 'int', 'long', 'register', 'restrict', 'return', 'short',
  'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union',
  'unsigned', 'void', 'volatile', 'while', '_Alignas', '_Alignof',
  '_Atomic', '_Bool', '_Complex', '_Generic', '_Imaginary', '_Noreturn',
  '_Static_assert', '_Thread_local', 'main', 'printf', 'scanf'
]);

const C_IDENTIFIER_REGEX = /^[A-Za-z_][A-Za-z0-9_]*$/;

export function evaluateComparison(lhs: number, op: ComparisonOp, rhs: number): boolean {
  switch (op) {
    case '<':
      return lhs < rhs;
    case '<=':
      return lhs <= rhs;
    case '>':
      return lhs > rhs;
    case '>=':
      return lhs >= rhs;
    case '==':
      return lhs === rhs;
    case '!=':
      return lhs !== rhs;
  }
}

export function applyUpdate(current: number, direction: UpdateDir, stepValue: number): { next: number; overflow: boolean } {
  const next = direction === 'inc' ? current + stepValue : current - stepValue;
  if (next > C_INT32_MAX || next < C_INT32_MIN) {
    return { next, overflow: true };
  }
  return { next, overflow: false };
}

export function formatUpdateExpression(varName: string, direction: UpdateDir, stepValue: number): string {
  if (stepValue === 1) {
    return direction === 'inc' ? `${varName}++` : `${varName}--`;
  }
  return direction === 'inc' ? `${varName} += ${stepValue}` : `${varName} -= ${stepValue}`;
}

function isValidInt32(n: number): boolean {
  return Number.isInteger(n) && n >= C_INT32_MIN && n <= C_INT32_MAX;
}

function detectSingleLoopInfiniteRisk(
  start: number,
  op: ComparisonOp,
  end: number,
  dir: UpdateDir,
  step: number,
  loopType: LoopType
): boolean {
  if (step === 0) {
    // If condition is true initially (or after 0 change), never terminates
    if (loopType === 'do-while') {
      return evaluateComparison(start, op, end);
    }
    return evaluateComparison(start, op, end);
  }

  const initiallyTrue = evaluateComparison(start, op, end);
  const firstCheckVal = loopType === 'do-while' ? (dir === 'inc' ? start + step : start - step) : start;
  const activeTrue = loopType === 'do-while' ? evaluateComparison(firstCheckVal, op, end) : initiallyTrue;

  if (!activeTrue) return false;

  if ((op === '<' || op === '<=') && dir === 'dec') return true;
  if ((op === '>' || op === '>=') && dir === 'inc') return true;
  if (op === '!=') {
    const diff = end - firstCheckVal;
    if (dir === 'inc') {
      // Moving upward: terminates only if end > firstCheckVal and (end - firstCheckVal) % step === 0
      if (diff <= 0 || diff % step !== 0) return true;
    } else {
      // Moving downward: terminates only if end < firstCheckVal and (firstCheckVal - end) % step === 0
      if (diff >= 0 || Math.abs(diff) % step !== 0) return true;
    }
  }
  return false;
}

export function validateLoopConfig(config: LoopConfig, loopType: LoopType): ValidationResult {
  const errors: ValidationIssue[] = [];
  const warnings: ValidationIssue[] = [];

  // 1. Validate outer/single variable identifier
  if (!config.variableName || !C_IDENTIFIER_REGEX.test(config.variableName)) {
    errors.push({
      field: 'variableName',
      message: 'Variable name must start with a letter or underscore and contain only letters, digits, or underscores.',
      severity: 'error',
    });
  } else if (C_RESERVED_KEYWORDS.has(config.variableName)) {
    errors.push({
      field: 'variableName',
      message: `"${config.variableName}" is a reserved C keyword or standard identifier.`,
      severity: 'error',
    });
  }

  // 2. Validate numeric ranges (32-bit C signed int)
  if (!isValidInt32(config.startValue)) {
    errors.push({
      field: 'startValue',
      message: `Start value must be a valid 32-bit C int (${C_INT32_MIN} to ${C_INT32_MAX}).`,
      severity: 'error',
    });
  }
  if (!isValidInt32(config.endValue)) {
    errors.push({
      field: 'endValue',
      message: `Ending value must be a valid 32-bit C int (${C_INT32_MIN} to ${C_INT32_MAX}).`,
      severity: 'error',
    });
  }
  if (!Number.isInteger(config.stepValue) || config.stepValue < 0 || config.stepValue > C_INT32_MAX) {
    errors.push({
      field: 'stepValue',
      message: 'Step value must be a non-negative 32-bit integer.',
      severity: 'error',
    });
  }
  if (!Number.isInteger(config.maxSteps) || config.maxSteps < 10 || config.maxSteps > 2000) {
    errors.push({
      field: 'maxSteps',
      message: 'Safety step limit must be between 10 and 2000.',
      severity: 'error',
    });
  }

  // 3. Nested-loop specific validations
  if (loopType === 'nested-for') {
    if (!config.innerVariableName || !C_IDENTIFIER_REGEX.test(config.innerVariableName)) {
      errors.push({
        field: 'innerVariableName',
        message: 'Inner variable name must be a valid C identifier.',
        severity: 'error',
      });
    } else if (C_RESERVED_KEYWORDS.has(config.innerVariableName)) {
      errors.push({
        field: 'innerVariableName',
        message: `"${config.innerVariableName}" is a reserved C keyword.`,
        severity: 'error',
      });
    } else if (config.innerVariableName === config.variableName) {
      errors.push({
        field: 'innerVariableName',
        message: `Inner variable name cannot be the same as outer variable "${config.variableName}".`,
        severity: 'error',
      });
    }

    if (!isValidInt32(config.innerStartValue)) {
      errors.push({
        field: 'innerStartValue',
        message: 'Inner start value must be a valid 32-bit C int.',
        severity: 'error',
      });
    }
    if (config.innerBoundMode === 'fixed' && !isValidInt32(config.innerEndValue)) {
      errors.push({
        field: 'innerEndValue',
        message: 'Inner end value must be a valid 32-bit C int.',
        severity: 'error',
      });
    }
    if (!Number.isInteger(config.innerStepValue) || config.innerStepValue < 0 || config.innerStepValue > C_INT32_MAX) {
      errors.push({
        field: 'innerStepValue',
        message: 'Inner step value must be a non-negative 32-bit integer.',
        severity: 'error',
      });
    }
  }

  // 4. Educational warnings (non-blocking)
  let infiniteLoopRisk = false;
  let initiallyFalseRisk = false;

  if (errors.length === 0) {
    const outerInitiallyTrue = evaluateComparison(config.startValue, config.operator, config.endValue);
    if (!outerInitiallyTrue) {
      initiallyFalseRisk = true;
      if (loopType === 'do-while') {
        warnings.push({
          field: 'condition',
          message: `Condition (${config.startValue} ${config.operator} ${config.endValue}) is initially FALSE, but do-while executes its body ONCE before checking!`,
          severity: 'warning',
        });
      } else {
        warnings.push({
          field: 'condition',
          message: `Condition (${config.startValue} ${config.operator} ${config.endValue}) is initially FALSE — this pre-test loop will execute 0 iterations.`,
          severity: 'warning',
        });
      }
    }

    if (config.stepValue === 0) {
      infiniteLoopRisk = true;
      warnings.push({
        field: 'stepValue',
        message: 'Step value is 0! The loop variable never changes, creating an infinite loop (guarded by safety limit).',
        severity: 'warning',
      });
    } else if (
      detectSingleLoopInfiniteRisk(
        config.startValue,
        config.operator,
        config.endValue,
        config.direction,
        config.stepValue,
        loopType
      )
    ) {
      infiniteLoopRisk = true;
      warnings.push({
        field: 'direction',
        message: `Infinite loop risk detected: "${formatUpdateExpression(config.variableName, config.direction, config.stepValue)}" moves away from or skips the termination target. Safety Guard will halt at ${config.maxSteps} steps.`,
        severity: 'warning',
      });
    }

    if (loopType === 'nested-for') {
      const targetEnd = config.innerBoundMode === 'outer' ? config.startValue : config.innerEndValue;
      if (config.innerStepValue === 0) {
        infiniteLoopRisk = true;
        warnings.push({
          field: 'innerStepValue',
          message: 'Inner step value is 0! The inner loop variable never changes (guarded by safety limit).',
          severity: 'warning',
        });
      } else if (
        outerInitiallyTrue &&
        detectSingleLoopInfiniteRisk(
          config.innerStartValue,
          config.innerOperator,
          targetEnd,
          config.innerDirection,
          config.innerStepValue,
          'for'
        )
      ) {
        infiniteLoopRisk = true;
        warnings.push({
          field: 'innerDirection',
          message: `Inner loop infinite risk detected: "${formatUpdateExpression(config.innerVariableName, config.innerDirection, config.innerStepValue)}" may never terminate.`,
          severity: 'warning',
        });
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    infiniteLoopRisk,
    initiallyFalseRisk,
  };
}
