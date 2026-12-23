import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { globbySync } from 'globby';
import { navigation } from './navigation.mjs';

const DOCS_DIR = path.resolve(import.meta.dirname, '../app/(docs)');
const PRIVATE_AUDIENCE = /audience: 'private'/;

it('lists every public docs page', () => {
  const urls = new Set(Object.values(navigation).flatMap((pages) => pages.map((page) => page.url)));

  const missing = globbySync('react/*/*/page.mdx', { cwd: DOCS_DIR })
    .filter((file) => !PRIVATE_AUDIENCE.test(fs.readFileSync(path.join(DOCS_DIR, file), 'utf8')))
    .map((file) => `/${path.posix.dirname(file)}`)
    .filter((url) => !urls.has(url));

  expect(missing).toEqual([]);
});
