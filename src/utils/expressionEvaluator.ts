export interface EvaluationContext {
  components: any[];
  apis: any[];
  globalState: Record<string, any>;
}

export function evaluateExpression(expression: string, context: EvaluationContext): any {
  if (!expression || typeof expression !== 'string') {
    return expression;
  }

  const expressionPattern = /\{\{([^}]+)\}\}/g;
  const matches = expression.match(expressionPattern);

  if (!matches) {
    return expression;
  }

  let result: any = expression;

  matches.forEach(match => {
    const code = match.slice(2, -2).trim();

    try {
      const evaluated = evaluateCode(code, context);

      if (matches.length === 1 && expression === match) {
        result = evaluated;
      } else {
        result = result.replace(match, String(evaluated ?? ''));
      }
    } catch (error) {
      console.error(`Error evaluating expression: ${code}`, error);
      result = result.replace(match, '');
    }
  });

  return result;
}

function evaluateCode(code: string, context: EvaluationContext): any {
  const parts = code.split('.');

  if (parts[0] === 'appsmith') {
    if (parts[1] === 'store') {
      return context.globalState[parts.slice(2).join('.')];
    }
  }

  const component = context.components.find(c => c.id === parts[0]);
  if (component) {
    return getComponentValue(component, parts.slice(1));
  }

  const api = context.apis.find(a => a.id === parts[0]);
  if (api) {
    return getApiValue(api, parts.slice(1));
  }

  if (context.globalState[parts[0]] !== undefined) {
    let value = context.globalState[parts[0]];
    for (let i = 1; i < parts.length; i++) {
      value = value?.[parts[i]];
    }
    return value;
  }

  try {
    const func = new Function(
      'components',
      'apis',
      'globalState',
      `return ${code}`
    );
    return func(context.components, context.apis, context.globalState);
  } catch (error) {
    console.error('Failed to evaluate code:', code, error);
    return undefined;
  }
}

function getComponentValue(component: any, path: string[]): any {
  if (path.length === 0) {
    return component;
  }

  const firstKey = path[0];

  switch (component.type) {
    case 'input':
      if (firstKey === 'text' || firstKey === 'value') {
        return component.props.defaultText || '';
      }
      if (firstKey === 'isValid') {
        return component.props.isValid !== false;
      }
      break;

    case 'button':
      if (firstKey === 'isLoading') {
        return component.props.isLoading || false;
      }
      break;

    case 'select':
      if (firstKey === 'selectedOption' || firstKey === 'value') {
        return component.props.selectedValue;
      }
      break;

    case 'checkbox':
      if (firstKey === 'isChecked' || firstKey === 'value') {
        return component.props.isChecked || false;
      }
      break;

    case 'table':
      if (firstKey === 'selectedRow') {
        return component.props.selectedRow;
      }
      if (firstKey === 'selectedRows') {
        return component.props.selectedRows || [];
      }
      if (firstKey === 'tableData') {
        return component.props.tableData || [];
      }
      if (firstKey === 'pageNo') {
        return component.props.pageNo || 1;
      }
      if (firstKey === 'searchText') {
        return component.props.searchText || '';
      }
      break;
  }

  if (component.props[firstKey] !== undefined) {
    let value = component.props[firstKey];
    for (let i = 1; i < path.length; i++) {
      value = value?.[path[i]];
    }
    return value;
  }

  return undefined;
}

function getApiValue(api: any, path: string[]): any {
  if (path.length === 0) {
    return api;
  }

  const firstKey = path[0];

  if (firstKey === 'data') {
    let value = api.response;
    for (let i = 1; i < path.length; i++) {
      value = value?.[path[i]];
    }
    return value;
  }

  if (firstKey === 'isLoading') {
    return api.isLoading || false;
  }

  if (firstKey === 'error') {
    return api.error;
  }

  if (firstKey === 'response') {
    let value = api.response;
    for (let i = 1; i < path.length; i++) {
      value = value?.[path[i]];
    }
    return value;
  }

  return undefined;
}

export function hasExpressions(value: any): boolean {
  if (typeof value !== 'string') return false;
  return /\{\{[^}]+\}\}/.test(value);
}

export function evaluateObjectExpressions(obj: any, context: EvaluationContext): any {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (typeof obj === 'string') {
    return evaluateExpression(obj, context);
  }

  if (Array.isArray(obj)) {
    return obj.map(item => evaluateObjectExpressions(item, context));
  }

  if (typeof obj === 'object') {
    const result: any = {};
    for (const key in obj) {
      result[key] = evaluateObjectExpressions(obj[key], context);
    }
    return result;
  }

  return obj;
}
