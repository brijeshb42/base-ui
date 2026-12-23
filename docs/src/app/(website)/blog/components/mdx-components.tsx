import * as React from 'react';
import { mdxComponentsCommon } from 'docs/src/mdx-components';
import * as CodeBlock from 'docs/src/components/CodeBlock';
import type { CodeBlockProps } from '@mui/internal-docs-kit';
import { DocsCodeBlock } from 'docs/src/components/CodeBlock/DocsCodeBlock';
import * as Figure from './Figure';
import * as Table from './Table';
import { Video } from './Video';
import './Article.css';

export const mdxComponents = {
  ...mdxComponentsCommon,
  h1: () => null,
  pre: ({ tabIndex, ...props }: React.ComponentProps<'pre'>) => <CodeBlock.Pre {...props} />,
  CodeBlock: (props: CodeBlockProps) => (
    <DocsCodeBlock {...props} breakout="MdFigure BlogArticleBreakout" copy="disabled" />
  ),
  table: (props: React.ComponentProps<'table'>) => (
    <Table.Root {...props} className="BlogArticleBreakout" />
  ),
  thead: Table.Head,
  tbody: Table.Body,
  tr: Table.Row,
  th: (props: React.ComponentProps<'th'>) =>
    props.scope === 'row' ? <Table.RowHeader {...props} /> : <Table.ColumnHeader {...props} />,
  td: Table.Cell,
  // Custom components
  Figure: (props: React.ComponentProps<'figure'>) => (
    <Figure.Root {...props} className="BlogArticleBreakout" />
  ),
  FigureFrame: Figure.Frame,
  Figcaption: Figure.Caption,
  Video,
};
