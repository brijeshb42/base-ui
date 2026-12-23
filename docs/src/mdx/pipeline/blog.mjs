import remarkTypography from 'remark-typography';

import rehypeSlug from '../../components/QuickNav/rehypeSlug.mjs';
import rehypeKbd from '../../components/Kbd/rehypeKbd.mjs';

/** @type {import('unified').PluggableList} */
export const remarkPlugins = [remarkTypography];

/** @type {import('unified').PluggableList} */
export const rehypePlugins = [rehypeSlug, rehypeKbd];
