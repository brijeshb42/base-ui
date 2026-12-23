import { describe, expect, it } from 'vitest';
import type { DemoVariant } from '@mui/internal-docs-kit';
import { getDemoExportOptions } from './demoExportOptions';

const tailwind: DemoVariant = {
  name: 'Tailwind',
  label: 'Tailwind v4',
  live: null,
  files: [],
  dependencies: [],
};

describe('getDemoExportOptions', () => {
  it('loads the Tailwind v4 browser runtime for Tailwind exports', () => {
    const { head } = getDemoExportOptions({}, tailwind);
    expect(head).toContain('https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4');
  });

  it('escapes the injected class attribute', () => {
    const { head } = getDemoExportOptions(
      {},
      {
        ...tailwind,
        metadata: { classNames: ['safe', 'content-["<tag>&"]'] },
      },
    );

    expect(head).toContain(
      '<meta name="custom" class="safe content-[&quot;&lt;tag&gt;&amp;&quot;]" />',
    );
  });

  it('ignores non-string class metadata', () => {
    const { head } = getDemoExportOptions(
      {},
      {
        ...tailwind,
        metadata: { classNames: [{ unexpected: 'value' }] },
      },
    );

    expect(head).not.toContain('<meta name="custom"');
  });

  it('omits the Tailwind runtime for CSS Modules', () => {
    const { head } = getDemoExportOptions({}, { ...tailwind, name: 'CssModules' });
    expect(head).toBe('<link rel="stylesheet" href="demo.css" />');
  });
});
