// @ts-check
import { stringToUrl } from './src/components/QuickNav/rehypeSlug.mjs';
import { navigation } from './src/data/navigation.mjs';
import { demoVariants } from './src/utils/demoVariants.mjs';
import { getTailwindMetadata } from './src/utils/tailwindDemoMetadata.mjs';
import { ordering } from './src/utils/typeOrder.mjs';

const stateParameterTypes = { state: 'State' };

// Both sections of the Forms page repeat the same H3 titles.
const formLibraries = ['React Hook Form', 'TanStack Form'];

/** @type {import('@mui/internal-docs-kit/node').DocsConfig} */
const docsConfig = {
  root: import.meta.dirname,
  titleSuffix: ' · Base UI',
  prehighlightDemoCount: 1,
  prehighlightCodeBlockCount: 1,
  variants: {
    ...demoVariants,
    Tailwind: { ...demoVariants.Tailwind, getMetadata: getTailwindMetadata },
  },
  getHeadingId: ({ title, depth, parents: [page, section] }) => {
    if (depth !== 3 || page !== 'Forms' || !formLibraries.includes(section)) {
      return undefined;
    }

    return stringToUrl(`${section} ${title}`);
  },
  pages: Object.entries(navigation).flatMap(([group, pages]) =>
    pages.map(({ title, url, external }) => ({
      title,
      url,
      group,
      file: external ? undefined : `src/app/(docs)${url}/page.mdx`,
    })),
  ),
  types: {
    rootDir: '..',
    ordering,
    formatExportName: (name) => name.replace(/Preview\./g, '.'),
    propParameterTypes: {
      render: stateParameterTypes,
      className: stateParameterTypes,
      style: stateParameterTypes,
    },
    descriptionReplacements: [
      { pattern: '\\n\\nDocumentation: .*$', replacement: '', flags: 'm' },
      { pattern: 'Base UI', replacement: 'Base\u00a0UI', flags: 'g' },
    ],
  },
};

export default docsConfig;
