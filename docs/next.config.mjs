// @ts-check
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import createMDX from '@next/mdx';
import { withDeploymentConfig, withDocs } from '@mui/internal-docs-kit/nextjs';
import docsConfig from './docs-kit.config.mjs';

const baseDir = import.meta.dirname;

const rootPackage = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

/**
 * @param {string} relativePath
 */
const localPlugin = (relativePath) => fileURLToPath(new URL(relativePath, import.meta.url));

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      'remark-gfm',
      '@mui/internal-docs-kit/remark',
      [localPlugin('./src/mdx/pipeline/remarkPipeline.mjs'), { baseDir }],
    ],
    rehypePlugins: [
      [localPlugin('./src/mdx/pipeline/rehypePipeline.mjs'), { baseDir }],
      '@mui/internal-docs-kit/rehype',
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  pageExtensions: ['mdx', 'tsx', 'ts'],
  env: {
    LIB_VERSION: rootPackage.version,
    SOURCE_CODE_REPO: 'https://github.com/mui/base-ui',
    BASE_URL: 'https://base-ui.com',
  },
  ...(process.env.NODE_ENV === 'production' && { distDir: 'export', output: 'export' }),
  devIndicators: false,
  experimental: {
    globalNotFound: true,
    turbopackFileSystemCacheForBuild: true,
    // The TS7 side-by-side alias (@typescript/typescript6) ships no `tsc` bin,
    // which the Next.js >= 16.3 CLI checker requires. Use the TS6 JS API instead.
    useTypeScriptCli: false,
  },
  agentRules: false,
};

export default withDocs(withMDX(withDeploymentConfig(nextConfig)), docsConfig);
