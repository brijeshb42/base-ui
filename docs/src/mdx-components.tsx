import * as React from 'react';
import * as CodeBlock from './components/CodeBlock';
import * as Table from './components/Table';
import * as QuickNav from './components/QuickNav/QuickNav';
import { InlineCode } from './components/Code';
import { Link } from './components/Link';
import { HeadingLink } from './components/HeadingLink';
import { PageIndex } from './components/PageIndex';
import { Subtitle } from './components/Subtitle/Subtitle';
import { Reference } from './components/ReferenceTable/ReferenceTable';
import { Kbd } from './components/Kbd/Kbd';
import { DocsCodeBlock } from './components/CodeBlock/DocsCodeBlock';
import { Demo } from './components/Demo/Demo';
import { proseComponents } from './mdx/proseComponents';
import './css/mdx-components.css';

interface MDXComponents {
  [key: string]: React.FC<any> | MDXComponents;
}

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

function HeadingBadge({ children }: { children: React.ReactNode }) {
  return <span className="MdHeadingBadge">{children}</span>;
}

function Heading({
  as: Tag,
  className,
  children,
  id,
  link = false,
  'data-heading-badge': headingBadge,
  ...otherProps
}: React.ComponentProps<HeadingLevel> & {
  as: HeadingLevel;
  link?: boolean;
  'data-heading-badge'?: string;
}) {
  const badge = headingBadge ? <HeadingBadge>{headingBadge}</HeadingBadge> : null;

  return (
    <Tag className={className} id={id} {...otherProps}>
      {link ? (
        <HeadingLink href={`#${id}`}>
          {children}
          {badge}
        </HeadingLink>
      ) : (
        <React.Fragment>
          {children}
          {badge}
        </React.Fragment>
      )}
    </Tag>
  );
}

// Maintain spacing between MDX components here
export const mdxComponentsCommon: MDXComponents = {
  ...proseComponents,
  a: Link,
  code: InlineCode,
  h1: (props) => (
    // Do not wrap heading tags in divs, that confuses Safari Reader
    <Heading as="h1" className="MdH1" {...props} />
  ),
  h2: (props) => <Heading as="h2" className="MdH2" link {...props} />,
  h3: (props) => <Heading as="h3" className="MdH3" link {...props} />,
  h4: (props) => <Heading as="h4" className="MdH4" {...props} />,
  h5: (props) => <Heading as="h5" className="MdH5" {...props} />,
  h6: (props) => <Heading as="h6" className="MdH6" {...props} />,
  kbd: Kbd,
  figure: (props) => <figure className="MdFigure" {...props} />,
  hr: (props) => <hr className="MdHr" {...props} />,
  // Custom components
  Meta: (props: React.ComponentProps<'meta'>) => {
    if (props.name === 'description' && String(props.content).length > 170) {
      throw new Error("Meta description shouldn't be longer than 170 chars");
    }
    // docs-kit reads <Meta> into the exported metadata, so rendering a tag here
    // would duplicate it.
    return null;
  },
};

export const mdxComponents: MDXComponents = {
  ...mdxComponentsCommon,
  pre: ({ tabIndex, ...props }) => <CodeBlock.Pre {...props} />,
  CodeBlock: DocsCodeBlock,
  Demo,
  table: (props) => <Table.Root className="MdTable" {...props} />,
  thead: Table.Head,
  tbody: Table.Body,
  tr: Table.Row,
  th: (props: React.ComponentProps<'th'>) =>
    props.scope === 'row' ? <Table.RowHeader {...props} /> : <Table.ColumnHeader {...props} />,
  td: Table.Cell,
  // Custom components
  Reference,
  PageIndex,
  QuickNav,
  Subtitle: (props) => <Subtitle {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return mdxComponents;
}
