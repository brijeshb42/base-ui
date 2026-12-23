'use client';

import { useCodeBlock } from '@mui/internal-docs-kit';
import type { CodeBlockProps } from '@mui/internal-docs-kit';

export function HighlightedCode(props: CodeBlockProps) {
  const { ref, source, language, html } = useCodeBlock(props);
  const codeProps = { ref, className: props.className, 'data-language': language };

  if (html !== undefined) {
    // eslint-disable-next-line react/no-danger -- Generated syntax highlighting markup.
    return <code {...codeProps} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return <code {...codeProps}>{source}</code>;
}
