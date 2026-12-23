import * as React from 'react';
import { format } from 'prettier/standalone';
import * as typescript from 'prettier/plugins/typescript';
import * as estree from 'prettier/plugins/estree';
import * as CodeBlock from '../CodeBlock';
import { TableCode } from '../TableCode';
import { TypeRef } from '../TypeRef/TypeRef';
import { getTypeHref } from '../../utils/typeLinks';

const detailWidth = 60;
const declarationWidth = 100;
const unionWidth = 40;
const shortUnionLength = 30;
const typePrefix = 'type _ = ';

type FormatMode = 'type' | 'declaration' | 'return';

const formatCode = React.cache(async (source: string, mode: FormatMode) => {
  if (
    mode !== 'declaration' &&
    source.length + typePrefix.length <= detailWidth &&
    !source.includes('{')
  ) {
    return source;
  }

  const code = mode === 'declaration' ? source : typePrefix + source;

  const options = {
    plugins: [typescript, estree],
    parser: 'typescript',
    singleQuote: true,
    objectWrap: 'collapse' as const,
    printWidth: mode === 'type' ? detailWidth : declarationWidth,
  };

  try {
    const formatted = await format(code, options);
    const text = formatted.trimEnd().replace(/;$/, '');

    if (mode === 'declaration') {
      return text;
    }

    const value = text.slice(typePrefix.length);

    return text.startsWith('type _ =\n') ? value.replace(/^ {2}/gm, '') : value;
  } catch {
    return source;
  }
});

function isUnion(type: string) {
  return type.includes(' | ') && !/^[\w.]+<.*>$/.test(type);
}

export function summarizeType(name: string, value: string) {
  if (/^(on|get)[A-Z]/.test(name)) {
    return 'function';
  }

  if (name === 'className') {
    return 'string | function';
  }

  if (name === 'render') {
    return 'ReactElement | function';
  }

  if (name === 'style') {
    return 'React.CSSProperties | function';
  }

  const type = value.replace(/ \| undefined$/, '');

  if (name === 'children' || name.endsWith('Ref')) {
    return type;
  }

  if (type.startsWith('((') && type.includes('=>')) {
    return 'function';
  }

  if (isUnion(type) && (type.split('|').length >= 3 || type.length >= shortUnionLength)) {
    return 'Union';
  }

  return type.includes('=>') ? 'function' : type;
}

const tokenPattern =
  /(^[ \t]*\/\*[\s\S]*?\*\/\n|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[\w$]+(?:\.[\w$]+)*|=>|\?:|[|&:?])/gm;

const keywords = new Set(['function', 'readonly', 'extends', 'keyof', 'typeof']);

const builtins = new Set([
  'any',
  'boolean',
  'string',
  'number',
  'void',
  'bigint',
  'unknown',
  'object',
  'never',
  'symbol',
]);

function tokenClass(token: string, next: string) {
  if (token === 'type' || /^\??: \(/.test(next)) {
    return 'dk-function';
  }

  if (token.startsWith('/*')) {
    return 'dk-comment';
  }

  if (/^['"]/.test(token)) {
    return 'dk-string';
  }

  if (token === 'undefined' || token === 'null') {
    return 'dk-nullish';
  }

  if (builtins.has(token) || /^(true|false|\d+)$/.test(token)) {
    return 'dk-constant';
  }

  if (keywords.has(token) || /^[|&:?=]/.test(token)) {
    return 'dk-keyword';
  }

  return /^[A-Z]/.test(token) ? 'dk-function' : 'dk-parameter';
}

function mergeTokens(value: string, links?: Record<string, string>) {
  const tokens = value.split(tokenPattern);

  const classes = tokens.map((token, index) =>
    index % 2 ? tokenClass(token, tokens.slice(index + 1, index + 4).join('')) : undefined,
  );

  const isPlain = (token: string) =>
    !token.includes('.') && !token.includes('/*') && !(links && getTypeHref(token, links));

  for (let index = tokens.length - 2; index > 1; index -= 2) {
    const previous = index - 2;
    const pair = tokens.slice(previous, index + 1);

    if (classes[index] !== classes[previous] || pair[1].trim() || !pair.every(isPlain)) {
      continue;
    }

    tokens.splice(previous, pair.length, pair.join(''));
    classes.splice(previous, pair.length, classes[previous]);
  }

  return { tokens, classes };
}

interface TypeTextProps {
  value: string;
  links?: Record<string, string>;
}

export function TypeText({ value, links }: TypeTextProps) {
  const { tokens, classes } = mergeTokens(value, links);

  return tokens.map((token, index) => {
    if (index % 2 === 0) {
      return token;
    }

    if (token.trimStart().startsWith('/**')) {
      return (
        <span hidden key={index}>
          {token}
        </span>
      );
    }

    const className = classes[index];

    if (className === 'dk-string') {
      return (
        <span className={className} key={index}>
          {token}
        </span>
      );
    }

    const isQualified = className === 'dk-function' && token.includes('.');

    const content = isQualified ? (
      token.split(/(\.)/).map((part, i) =>
        i % 2 ? (
          part
        ) : (
          <span className={className} key={i}>
            {part}
          </span>
        ),
      )
    ) : (
      <span className={className} key={index}>
        {token}
      </span>
    );

    const href = links && getTypeHref(token, links);

    if (href) {
      return (
        <TypeRef key={index} name={token} href={href}>
          {content}
        </TypeRef>
      );
    }

    return isQualified ? <React.Fragment key={index}>{content}</React.Fragment> : content;
  });
}

export async function SummaryType({ value }: { value: string }) {
  if (value.length > unionWidth && isUnion(value) && !value.includes('\n')) {
    const parts = value.split(' | ');

    return (
      <TableCode data-inline="">
        {parts.map((part, index) => (
          <React.Fragment key={part}>
            {index > 0 && (
              <React.Fragment>
                {' '}
                <br />
              </React.Fragment>
            )}
            <span className="dk-keyword">| </span>
            {index > 0 && ' '}
            <TypeText value={part} />
          </React.Fragment>
        ))}
      </TableCode>
    );
  }

  if (value.includes('=>')) {
    return (
      <CodeBlock.TypeInline>
        <TableCode>
          <TypeText value={value} />
        </TableCode>
      </CodeBlock.TypeInline>
    );
  }

  const text =
    value.length + typePrefix.length > detailWidth ? await formatCode(value, 'type') : value;

  return (
    <TableCode data-inline="">
      <TypeText value={text} />
    </TableCode>
  );
}

export async function FormattedType({
  value,
  links,
  mode = 'type',
}: TypeTextProps & { mode?: FormatMode }) {
  const text = await formatCode(value, mode);

  return (
    <CodeBlock.PreInline>
      <code className="language-ts">
        <TypeText value={text} links={links} />
      </code>
    </CodeBlock.PreInline>
  );
}
