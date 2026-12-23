import * as React from 'react';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import type { RootContent } from 'hast';
import type { ReferenceMethod, ReferenceRow } from '@mui/internal-docs-kit';
import { highlightCode } from '@mui/internal-docs-kit/highlight';
import remarkTypography from 'remark-typography';
import { FormattedType, SummaryType, summarizeType, TypeText } from './typePresentation';
import * as CodeBlock from '../CodeBlock';
import { HighlightedCode } from '../CodeBlock/HighlightedCode';
import { InlineCode } from '../Code';
import { Link } from '../Link';
import { TableCode } from '../TableCode';
import { proseComponents } from '../../mdx/proseComponents';

type Links = Record<string, string>;

export interface PropertyView {
  id: string;
  type?: React.ReactNode;
  shortType?: React.ReactNode;
  detailedType?: React.ReactNode;
  typeText?: string;
  description?: React.ReactNode;
  required?: boolean;
  default?: React.ReactNode;
  defaultText?: string;
  example?: React.ReactNode;
  readonly?: boolean;
  isStatic?: boolean;
}

export interface MethodView {
  id: string;
  description?: React.ReactNode;
  parameters: Array<{
    name: string;
    optional?: boolean;
    description?: React.ReactNode;
    type: React.ReactNode;
  }>;
  returnValue: React.ReactNode;
  returnValueDescription?: React.ReactNode;
}

const prose = new Map(Object.entries(proseComponents));
const markdown = unified().use(remarkParse).use(remarkTypography).use(remarkRehype);

async function BuildHighlightedCode({ source }: { source: string }) {
  const html = await highlightCode({ source, language: 'tsx' });

  return <HighlightedCode language="tsx" source={source} html={html} />;
}

function renderNodes(nodes: RootContent[], links: Links): React.ReactNode {
  return nodes.map((node, index) => {
    if (node.type === 'text') {
      return node.value;
    }

    if (node.type !== 'element') {
      return null;
    }

    const tag = node.tagName;
    const children = renderNodes(node.children, links);

    if (tag === 'pre') {
      const code = node.children[0];

      if (code?.type === 'element' && code.children[0]?.type === 'text') {
        return (
          <CodeBlock.Root key={index}>
            <CodeBlock.Pre>
              <BuildHighlightedCode source={code.children[0].value} />
            </CodeBlock.Pre>
          </CodeBlock.Root>
        );
      }
    }

    if (tag === 'code') {
      const value = node.children
        .map((child) => (child.type === 'text' ? child.value : ''))
        .join('');

      return (
        <InlineCode links={links} key={index}>
          {value}
        </InlineCode>
      );
    }

    if (tag === 'a' && typeof node.properties.href === 'string') {
      return (
        <Link key={index} href={node.properties.href}>
          {children}
        </Link>
      );
    }

    const component = prose.get(tag) ?? tag;
    const props = tag === 'ol' ? { key: index, start: node.properties.start } : { key: index };

    return React.createElement(component, props, children);
  });
}

export function renderDescription(value: string | undefined, links: Links) {
  if (!value) {
    return undefined;
  }

  const html = markdown.runSync(markdown.parse(value));

  return renderNodes(html.children, links);
}

const typeName = /[\w$]+(?:\.[\w$]+)*/g;

function getDetail({ type, detailedType, optional }: ReferenceRow, links: Links) {
  const isLinked = type?.match(typeName)?.some((name) => Object.hasOwn(links, name));
  const detail = isLinked ? type : (detailedType ?? type);

  if (!detail || !optional || detail.endsWith(' | undefined')) {
    return detail;
  }

  return `${detail} | undefined`;
}

function stripReadonlyArrays(type: string | undefined) {
  return type?.replace(/\breadonly (?=[^,|]*\[\])/g, '');
}

export function presentRows(
  rows: Record<string, ReferenceRow>,
  links: Links,
  getId?: (id: string) => string,
) {
  return Object.fromEntries(
    Object.entries(rows).map(([key, row]) => {
      const value = stripReadonlyArrays(row.type);

      const detail = stripReadonlyArrays(getDetail(row, links));

      const summary = value && summarizeType(row.name, value);
      const type = value && <TypeText value={value} links={links} />;

      return [
        key,
        {
          id: getId?.(row.id) ?? row.id,
          type,
          shortType: summary && <SummaryType value={summary} />,
          detailedType: detail && <FormattedType value={detail} links={links} />,
          typeText: summary,
          required: row.optional === false,
          default:
            row.defaultValue !== undefined ? <SummaryType value={row.defaultValue} /> : undefined,
          defaultText: row.defaultValue,
          description: renderDescription(row.description, links),
          example: renderDescription(row.example, links),
          readonly: row.readonly,
          isStatic: row.isStatic,
        } satisfies PropertyView,
      ];
    }),
  );
}

export function presentMethods(methods: Record<string, ReferenceMethod>, links: Links) {
  return Object.fromEntries(
    Object.entries(methods).map(([key, method]) => {
      const signature = method.signatures[0];

      return [
        key,
        {
          id: method.id,
          description: renderDescription(method.description, links),
          parameters: (signature?.parameters ?? []).map((parameter) => ({
            name: parameter.name,
            optional: parameter.optional,
            description: renderDescription(parameter.description, links),
            type: parameter.type && (
              <TableCode>
                <TypeText value={parameter.type} links={links} />
              </TableCode>
            ),
          })),
          returnValue: signature && (
            <TableCode>
              <TypeText value={signature.returnValue.type} links={links} />
            </TableCode>
          ),
          returnValueDescription: renderDescription(method.returnValueDescription, links),
        } satisfies MethodView,
      ];
    }),
  );
}
