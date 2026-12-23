/** @typedef {NonNullable<NonNullable<import('@mui/internal-docs-kit/node').DocsConfig['variants']>[string]['getMetadata']>} GetMetadata */

/**
 * @param {Parameters<GetMetadata>[0][number]} program
 * @param {Parameters<GetMetadata>[1]} Visitor
 */
function readClasses(program, Visitor) {
  const declarations = new Map();
  const values = [];

  new Visitor({
    VariableDeclarator({ id, init }) {
      if (id.type === 'Identifier') {
        declarations.set(id.name, init);
      }
    },
    JSXAttribute({ name, value }) {
      if (name.type === 'JSXIdentifier' && name.name === 'className' && value) {
        values.push(value.type === 'JSXExpressionContainer' ? value.expression : value);
      }
    },
  }).visit(program);

  function text(node, seen = new Set()) {
    if (node?.type === 'Literal' && typeof node.value === 'string') {
      return node.value;
    }

    if (node?.type === 'Identifier' && !seen.has(node.name)) {
      return text(declarations.get(node.name), new Set([...seen, node.name]));
    }

    if (node?.type === 'TemplateLiteral') {
      return node.quasis
        .map((part, i) => String(part.value.cooked) + text(node.expressions[i], seen))
        .join('');
    }

    if (node?.type === 'BinaryExpression' && node.operator === '+') {
      return text(node.left, seen) + text(node.right, seen);
    }

    return '';
  }

  return values.flatMap((value) => text(value).split(/\s+/)).filter(Boolean);
}

/** @type {GetMetadata} */
export const getTailwindMetadata = (programs, Visitor) => {
  const classes = programs.flatMap((program) => readClasses(program, Visitor));

  return { classNames: [...new Set(classes)] };
};
