import type * as React from 'react';
import type { SearchResult } from '@mui/internal-docs-kit';

export interface GroupedSearchResults {
  results: Array<{
    items: unknown[];
  }>;
}

export function getSearchResultCount(results: GroupedSearchResults) {
  return results.results.reduce((sum, group) => sum + group.items.length, 0);
}

export function searchResultToString(item: SearchResult | null) {
  return item ? item.title || item.slug : '';
}

export function handleModifiedEnterNavigation(
  event: React.KeyboardEvent,
  result: SearchResult | undefined,
  buildResultUrl: (result: SearchResult) => string,
) {
  // Ignore key presses during IME composition. `keyCode === 229` covers
  // Safari, where `isComposing` is unreliable.
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Safari needs the legacy IME key code because isComposing is unreliable.
  if (event.nativeEvent.isComposing || event.keyCode === 229) {
    return false;
  }

  if (event.key !== 'Enter' || (!event.metaKey && !event.ctrlKey && !event.altKey)) {
    return false;
  }

  if (!result) {
    return false;
  }

  event.preventDefault();
  event.stopPropagation();

  window.open(buildResultUrl(result), '_blank', 'noopener,noreferrer');
  return true;
}
