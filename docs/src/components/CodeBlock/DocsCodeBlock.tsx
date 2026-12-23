import type { CodeBlockProps } from '@mui/internal-docs-kit';
import * as CodeBlock from './CodeBlock';
import { HighlightedCode } from './HighlightedCode';

type DocsCodeProps = CodeBlockProps & {
  breakout?: string;
  copy?: 'enabled' | 'disabled';
};

export function DocsCodeBlock({ title, breakout, copy, ...props }: DocsCodeProps) {
  return (
    <CodeBlock.Root className={breakout ?? 'MdFigure'} showCopy={copy !== 'disabled'}>
      {title && <CodeBlock.Panel>{title}</CodeBlock.Panel>}
      <CodeBlock.Pre>
        <HighlightedCode {...props} />
      </CodeBlock.Pre>
    </CodeBlock.Root>
  );
}
