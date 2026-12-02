import { GeneratedCode, LoopConfig, LoopType, SubExpressionHighlight } from './types';
import { formatUpdateExpression } from './validation';

function findSpan(
  lines: string[],
  lineNumber: number,
  substring: string,
  kind: SubExpressionHighlight['kind'],
  searchFrom = 0
): SubExpressionHighlight {
  const lineText = lines[lineNumber - 1] ?? '';
  const startCol = lineText.indexOf(substring, searchFrom);
  if (startCol === -1) {
    return {
      line: lineNumber,
      startCol: 0,
      endCol: lineText.length,
      kind,
    };
  }
  return {
    line: lineNumber,
    startCol,
    endCol: startCol + substring.length,
    kind,
  };
}

export function getNestedPrintfStatement(config: LoopConfig): string {
  const v = config.variableName;
  const iv = config.innerVariableName;
  switch (config.nestedPrintPattern) {
    case 'stars':
      return `printf("* ");`;
    case 'mult':
      return `printf("%2d ", ${v} * ${iv});`;
    case 'coords':
    default:
      return `printf("(%d,%d) ", ${v}, ${iv});`;
  }
}

export function generateCCode(loopType: LoopType, config: LoopConfig): GeneratedCode {
  const v = config.variableName;
  const initExpr = `int ${v} = ${config.startValue}`;
  const condExpr = `${v} ${config.operator} ${config.endValue}`;
  const updateExpr = formatUpdateExpression(v, config.direction, config.stepValue);

  if (loopType === 'for') {
    const rawLines = [
      '#include <stdio.h>',
      '',
      'int main(void) {',
      `    for (${initExpr}; ${condExpr}; ${updateExpr}) {`,
      `        printf("%d\\n", ${v});`,
      '    }',
      '    return 0;',
      '}',
    ];

    const initSpan = findSpan(rawLines, 4, initExpr, 'init');
    const condSpan = findSpan(rawLines, 4, condExpr, 'condition-true', initSpan.endCol);
    const updateSpan = findSpan(rawLines, 4, updateExpr, 'update', condSpan.endCol);

    return {
      lines: rawLines.map((text, idx) => ({ lineNumber: idx + 1, text })),
      spans: {
        start: findSpan(rawLines, 3, 'int main(void)', 'start'),
        init: initSpan,
        condition: condSpan,
        body: findSpan(rawLines, 5, `printf("%d\\n", ${v});`, 'body'),
        update: updateSpan,
        end: findSpan(rawLines, 7, 'return 0;', 'end'),
      },
      expressions: {
        outerInit: `${v} = ${config.startValue}`,
        outerCondition: condExpr,
        outerUpdate: updateExpr,
      },
    };
  }

  if (loopType === 'while') {
    const rawLines = [
      '#include <stdio.h>',
      '',
      'int main(void) {',
      `    ${initExpr};`,
      `    while (${condExpr}) {`,
      `        printf("%d\\n", ${v});`,
      `        ${updateExpr};`,
      '    }',
      '    return 0;',
      '}',
    ];

    return {
      lines: rawLines.map((text, idx) => ({ lineNumber: idx + 1, text })),
      spans: {
        start: findSpan(rawLines, 3, 'int main(void)', 'start'),
        init: findSpan(rawLines, 4, `${initExpr};`, 'init'),
        condition: findSpan(rawLines, 5, condExpr, 'condition-true'),
        body: findSpan(rawLines, 6, `printf("%d\\n", ${v});`, 'body'),
        update: findSpan(rawLines, 7, `${updateExpr};`, 'update'),
        end: findSpan(rawLines, 9, 'return 0;', 'end'),
      },
      expressions: {
        outerInit: `${v} = ${config.startValue}`,
        outerCondition: condExpr,
        outerUpdate: updateExpr,
      },
    };
  }

  if (loopType === 'do-while') {
    const rawLines = [
      '#include <stdio.h>',
      '',
      'int main(void) {',
      `    ${initExpr};`,
      '    do {',
      `        printf("%d\\n", ${v});`,
      `        ${updateExpr};`,
      `    } while (${condExpr});`,
      '    return 0;',
      '}',
    ];

    return {
      lines: rawLines.map((text, idx) => ({ lineNumber: idx + 1, text })),
      spans: {
        start: findSpan(rawLines, 3, 'int main(void)', 'start'),
        init: findSpan(rawLines, 4, `${initExpr};`, 'init'),
        body: findSpan(rawLines, 6, `printf("%d\\n", ${v});`, 'body'),
        update: findSpan(rawLines, 7, `${updateExpr};`, 'update'),
        condition: findSpan(rawLines, 8, condExpr, 'condition-true'),
        end: findSpan(rawLines, 9, 'return 0;', 'end'),
      },
      expressions: {
        outerInit: `${v} = ${config.startValue}`,
        outerCondition: condExpr,
        outerUpdate: updateExpr,
      },
    };
  }

  // nested-for
  const iv = config.innerVariableName;
  const innerInitExpr = `int ${iv} = ${config.innerStartValue}`;
  const innerBoundStr = config.innerBoundMode === 'outer' ? v : String(config.innerEndValue);
  const innerCondExpr = `${iv} ${config.innerOperator} ${innerBoundStr}`;
  const innerUpdateExpr = formatUpdateExpression(iv, config.innerDirection, config.innerStepValue);
  const innerPrintf = getNestedPrintfStatement(config);

  const rawLines = [
    '#include <stdio.h>',
    '',
    'int main(void) {',
    `    for (${initExpr}; ${condExpr}; ${updateExpr}) {`,
    `        for (${innerInitExpr}; ${innerCondExpr}; ${innerUpdateExpr}) {`,
    `            ${innerPrintf}`,
    '        }',
    '        printf("\\n");',
    '    }',
    '    return 0;',
    '}',
  ];

  const outerInitSpan = findSpan(rawLines, 4, initExpr, 'init');
  const outerCondSpan = findSpan(rawLines, 4, condExpr, 'condition-true', outerInitSpan.endCol);
  const outerUpdateSpan = findSpan(rawLines, 4, updateExpr, 'update', outerCondSpan.endCol);

  const innerInitSpan = findSpan(rawLines, 5, innerInitExpr, 'init');
  const innerCondSpan = findSpan(rawLines, 5, innerCondExpr, 'condition-true', innerInitSpan.endCol);
  const innerUpdateSpan = findSpan(rawLines, 5, innerUpdateExpr, 'update', innerCondSpan.endCol);

  return {
    lines: rawLines.map((text, idx) => ({ lineNumber: idx + 1, text })),
    spans: {
      start: findSpan(rawLines, 3, 'int main(void)', 'start'),
      init: outerInitSpan,
      condition: outerCondSpan,
      body: findSpan(rawLines, 6, innerPrintf, 'body'),
      update: outerUpdateSpan,
      end: findSpan(rawLines, 10, 'return 0;', 'end'),
      innerInit: innerInitSpan,
      innerCondition: innerCondSpan,
      innerBody: findSpan(rawLines, 6, innerPrintf, 'body'),
      innerUpdate: innerUpdateSpan,
      newline: findSpan(rawLines, 8, 'printf("\\n");', 'body'),
    },
    expressions: {
      outerInit: `${v} = ${config.startValue}`,
      outerCondition: condExpr,
      outerUpdate: updateExpr,
      innerInit: `${iv} = ${config.innerStartValue}`,
      innerCondition: innerCondExpr,
      innerUpdate: innerUpdateExpr,
    },
  };
}
