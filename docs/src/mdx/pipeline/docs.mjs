import remarkTypography from 'remark-typography';

import rehypeExtractToc from '@stefanprobst/rehype-extract-toc';
import remarkQuickNavExcludeHeading from '../../components/QuickNav/remarkQuickNavExcludeHeading.mjs';
import rehypeSlug from '../../components/QuickNav/rehypeSlug.mjs';
import rehypeQuickNav from '../../components/QuickNav/rehypeQuickNav.mjs';
import rehypeSubtitle from '../../components/Subtitle/rehypeSubtitle.mjs';
import rehypeKbd from '../../components/Kbd/rehypeKbd.mjs';
import remarkHeadingTags from '../remarkHeadingTags.mjs';

/** @type {import('unified').PluggableList} */
export const remarkPlugins = [remarkHeadingTags, remarkTypography, remarkQuickNavExcludeHeading];

/** @type {import('unified').PluggableList} */
export const rehypePlugins = [
  rehypeSlug,
  rehypeExtractToc,
  rehypeQuickNav,
  rehypeSubtitle,
  rehypeKbd,
];
