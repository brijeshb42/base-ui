'use client';

import { useSearch } from '@mui/internal-docs-kit';

const visibility = process.env.SHOW_PRIVATE_PAGES === 'true' ? 'all' : 'public';

const loadPages = () => import('@mui/internal-docs-kit/search-index');

export function useDocsSearch(query: string, state: 'open' | 'closed') {
  return useSearch({ pages: state === 'open' ? loadPages : undefined, query, visibility });
}
