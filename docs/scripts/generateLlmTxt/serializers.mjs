import path from 'node:path';
import { collectDemo, variantsFor } from '@mui/internal-docs-kit/node';
import { heading, code, paragraph } from './mdxNodeHelpers.mjs';
import { processPropsReferenceTable } from './propsReferenceTableProcessor.mjs';
import { processReleaseTimeline } from './releaseTimelineProcessor.mjs';
import {
  getInstallCommand,
  INSTALLATION_PACKAGE_MANAGERS,
} from '../../src/components/InstallationBlock/model.ts'; // eslint-disable-line import/extensions

function installationBlock(node) {
  const pkg = node.attributes.find((attr) => attr.name === 'package')?.value || '@base-ui/react';

  return INSTALLATION_PACKAGE_MANAGERS.flatMap((packageManager) => [
    heading(3, packageManager.label),
    code(getInstallCommand(packageManager, pkg), 'bash'),
  ]);
}

/** @type {import('@mui/internal-docs-kit/node').MarkdownSerializer} */
const demo = async (node, { file, config }) => {
  const src = node.attributes.find(
    (attr) => attr.type === 'mdxJsxAttribute' && attr.name === 'src',
  )?.value;

  if (typeof src !== 'string') {
    throw new Error('Demo needs a relative src path');
  }

  const variants = await variantsFor(path.resolve(path.dirname(file), src), config);
  const tailwind = variants.findIndex(({ name }) => name === 'Tailwind');

  if (tailwind > 0) {
    variants.unshift(...variants.splice(tailwind, 1));
  }

  const sections = await Promise.all(
    variants.map(async ({ name, label, entry }) => {
      const { files } = await collectDemo(entry, config);

      if (name === 'CssModules') {
        const cssIndex = files.findIndex((item) => item.name === 'index.module.css');

        if (cssIndex > 0) {
          files.unshift(...files.splice(cssIndex, 1));
        }
      }

      return [
        heading(3, name === 'Tailwind' ? 'Tailwind' : label),
        paragraph(
          `This example shows how to implement the component using ${name === 'Tailwind' ? 'Tailwind CSS' : label}.`,
        ),
        ...files.map((item) => code(`/* ${item.name} */\n${item.source}`, item.language)),
      ];
    }),
  );

  return [heading(2, 'Demo'), ...sections.flat()];
};

/** @type {Record<string, import('@mui/internal-docs-kit/node').MarkdownSerializer>} */
export const serializers = {
  Demo: demo,
  InstallationBlock: installationBlock,
  PropsReferenceTable: processPropsReferenceTable,
  ReleaseTimeline: processReleaseTimeline,
};
