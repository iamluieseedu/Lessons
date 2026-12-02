export type LoopType = 'for' | 'while' | 'do-while' | 'nested-for';

export type ViewMode = LoopType | 'compare';

export type ComparisonOp = '<' | '<=' | '>' | '>=' | '==' | '!=';

export type UpdateDir = 'inc' | 'dec';

export type InnerBoundMode = 'fixed' | 'outer';

export type NestedPrintPattern = 'coords' | 'stars' | 'mult';

export type PresentationScale = 'standard' | 'large' | 'projector';

export type AnatomyPart = 'init' | 'condition' | 'update' | 'body' | null;

export interface LoopConfig {
  variableName: string;
  startValue: number;
  operator: ComparisonOp;
  endValue: number;
  direction: UpdateDir;
  stepValue: number;
  maxSteps: number;
  // Inner loop parameters (used when loopType === 'nested-for')
  innerVariableName: string;
  innerStartValue: number;
  innerOperator: ComparisonOp;
  innerBoundMode: InnerBoundMode;
  innerEndValue: number;
  innerDirection: UpdateDir;
  innerStepValue: number;
  nestedPrintPattern: NestedPrintPattern;
}

export interface ValidationIssue {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationIssue[];
  warnings: ValidationIssue[];
  infiniteLoopRisk: boolean;
  initiallyFalseRisk: boolean;
}

export type StepPhase =
  | 'start'
  | 'init'
  | 'condition'
  | 'body'
  | 'update'
  | 'inner-init'
  | 'inner-condition'
  | 'inner-body'
  | 'inner-update'
  | 'newline'
  | 'end'
  | 'halt-safety';

export type HighlightKind =
  | 'start'
  | 'init'
  | 'condition-true'
  | 'condition-false'
  | 'body'
  | 'update'
  | 'end'
  | 'error';

export interface SubExpressionHighlight {
  line: number; // 1-based
  startCol: number; // 0-based inclusive
  endCol: number; // 0-based exclusive
  kind: HighlightKind;
}

export interface ConditionEvaluation {
  variableName: string;
  variableValue: number;
  rawExpression: string;
  substitutedExpression: string;
  result: boolean;
  scope: 'outer' | 'inner';
}

export type FlowchartNodeId =
  | 'start'
  | 'init'
  | 'condition'
  | 'body'
  | 'update'
  | 'end'
  | 'outer-init'
  | 'outer-cond'
  | 'inner-init'
  | 'inner-cond'
  | 'inner-body'
  | 'inner-update'
  | 'outer-update';

export interface ExecutionStep {
  stepIndex: number;
  phase: StepPhase;
  operationLabel: string;
  activeLine: number;
  subHighlight: SubExpressionHighlight | null;
  flowchartNode: FlowchartNodeId;
  flowchartEdge: string | null;
  // Variable snapshots
  outerVar: string;
  outerPrev: number | null;
  outerCurr: number | null;
  innerVar: string | null;
  innerPrev: number | null;
  innerCurr: number | null;
  // Condition evaluation snapshot (non-null on condition phases)
  conditionEval: ConditionEvaluation | null;
  // Iteration counts
  iterationCount: number;
  innerIterationCount: number;
  // Terminal output produced ON this step (empty string if none)
  outputDelta: string;
  // Cumulative terminal output up to and including this step
  cumulativeOutput: string;
  // Plain-English explanation
  explanation: string;
  // Optional inline educational notice
  notice?: {
    type: 'info' | 'warning' | 'danger';
    text: string;
  };
  // Status
  status: 'ready' | 'running' | 'completed' | 'halted';
  // For Transition Table linking
  passNumber: number;
  innerPassNumber: number;
}

export interface CodeLineMeta {
  lineNumber: number;
  text: string;
}

export interface GeneratedCode {
  lines: CodeLineMeta[];
  spans: {
    start: SubExpressionHighlight;
    init: SubExpressionHighlight;
    condition: SubExpressionHighlight;
    body: SubExpressionHighlight;
    update: SubExpressionHighlight;
    end: SubExpressionHighlight;
    // Nested-only spans
    innerInit?: SubExpressionHighlight;
    innerCondition?: SubExpressionHighlight;
    innerBody?: SubExpressionHighlight;
    innerUpdate?: SubExpressionHighlight;
    newline?: SubExpressionHighlight;
  };
  expressions: {
    outerInit: string;
    outerCondition: string;
    outerUpdate: string;
    innerInit?: string;
    innerCondition?: string;
    innerUpdate?: string;
  };
}

export interface SimulationResult {
  loopType: LoopType;
  config: LoopConfig;
  code: GeneratedCode;
  steps: ExecutionStep[];
  totalIterations: number;
  haltedBySafety: boolean;
  haltedReason: string | null;
  exitCode: number;
  finalOutput: string;
}

export interface TransitionRowSingle {
  rowId: string;
  passNumber: number;
  stepIndex: number;
  varValue: string;
  substitutedCondition: string;
  booleanResult: 'TRUE' | 'FALSE' | '…';
  updateValue: string; // updated number, 'Exit Loop', or '…'
  outputValue: string;
  isActive: boolean;
  isCompleted: boolean;
}

export interface TransitionRowNested {
  rowId: string;
  stepIndex: number;
  outerValue: string;
  outerCondition: string;
  outerBool: 'TRUE' | 'FALSE' | '…';
  innerValue: string;
  innerCondition: string;
  innerBool: 'TRUE' | 'FALSE' | '…' | '—';
  innerUpdate: string;
  outerUpdate: string;
  outputValue: string;
  isActive: boolean;
  isCompleted: boolean;
}

export interface TransitionTableData {
  kind: 'single' | 'nested';
  headers: string[];
  singleRows: TransitionRowSingle[];
  nestedRows: TransitionRowNested[];
}

export type PresetCategory =
  | 'Basic'
  | 'Nested Loops (i & j)'
  | 'Step Variations'
  | 'Edge Cases & Safety';

export interface PresetDefinition {
  id: string;
  name: string;
  category: PresetCategory;
  description: string;
  recommendedLoopType: LoopType;
  config: Partial<LoopConfig>;
}
