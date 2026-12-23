import { mdxToMarkdown } from '@mui/internal-docs-kit/node';
import docsConfig from '../../docs-kit.config.mjs';
import { resolveMdLinks } from './resolver.mjs';
import { serializers } from './serializers.mjs';

export function toPageMarkdown({ file, url, source, tree }, { snapshots, urlsWithMdVersion }) {
  return mdxToMarkdown(source, file, {
    ...docsConfig,
    tree,
    snapshots,
    serializers,
    remarkPlugins: [[resolveMdLinks, { urlPath: url, urlsWithMdVersion }]],
  });
}
