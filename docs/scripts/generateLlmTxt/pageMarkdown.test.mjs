import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { preparePages } from '@mui/internal-docs-kit/node';
import docsConfig from '../../docs-kit.config.mjs';
// eslint-disable-next-line import/extensions
import { releases } from '../../src/data/releases.ts';
import { toPageMarkdown } from './pageMarkdown.mjs';

const ACCORDION_URL = '/react/components/accordion';
const DIRECTION_PROVIDER_URL = '/react/utils/direction-provider';
const RELEASES_URL = '/react/overview/releases';

describe('toPageMarkdown', () => {
  let prepared;

  beforeAll(async () => {
    prepared = await preparePages({
      ...docsConfig,
      pages: [ACCORDION_URL, DIRECTION_PROVIDER_URL, RELEASES_URL].map((url) => ({
        url,
        file: path.join('src/app/(docs)', url, 'page.mdx'),
      })),
    });
  });

  function convert(url, urlsWithMdVersion = new Set()) {
    const page = prepared.pages.find((entry) => entry.url === url);

    return toPageMarkdown(page, { snapshots: prepared.snapshots, urlsWithMdVersion });
  }

  it('converts a component page', async () => {
    const result = await convert(ACCORDION_URL);

    expect(result.title).toBe('Accordion');
    expect(result.subtitle).toBe('A set of collapsible panels with headings.');
    expect(result.description).toBe(
      'A high-quality, unstyled React accordion component that displays a set of collapsible panels with headings.',
    );
    expect(result.markdown).toMatchSnapshot();
  });

  it('converts a utility page', async () => {
    const result = await convert(DIRECTION_PROVIDER_URL);

    expect(result.title).toBe('Direction Provider');
    expect(result.markdown).toMatchSnapshot();
  });

  it('includes every release from releases.ts', async () => {
    const releaseUrl = (release) => `${RELEASES_URL}/${release.versionSlug}`;
    const { markdown } = await convert(RELEASES_URL, new Set(releases.map(releaseUrl)));

    // Duplicate highlights must be checked in their own release's section.
    const sections = markdown.replace(/\\(.)/g, '$1').split(/(?=^### )/m);

    for (const release of releases) {
      const heading = `### [${release.version}](${releaseUrl(release)}.md)`;
      const section = sections.find((text) => text.startsWith(heading));

      expect(section).toBeDefined();

      for (const highlight of release.highlights) {
        expect(section).toContain(`- ${highlight}`);
      }
    }
  });
});
