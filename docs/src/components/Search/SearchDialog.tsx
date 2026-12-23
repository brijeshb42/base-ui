'use client';
import * as React from 'react';
import type { SearchResult } from '@mui/internal-docs-kit';
import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog } from '@base-ui/react/dialog';
import { ScrollArea } from '@base-ui/react/scroll-area';
import { CornerDownLeft } from 'lucide-react';
import { MagnifyingGlassIcon } from 'docs/src/icons/MagnifyingGlassIcon';
import { handleModifiedEnterNavigation, searchResultToString } from './searchUtils';
import { SearchResultsList } from './SearchResultsList';
import { useDeferredEmptySearchResults } from './useDeferredEmptySearchResults';
import { useDocsSearch } from './useDocsSearch';
import { useSearchTracking } from './useSearchTracking';
import './Search.css';

const searchResultClasses = {
  group: 'SearchGroup',
  groupLabel: 'SearchGroupLabel',
  item: 'SearchOptionItem',
  breadcrumbPart: 'SearchBreadcrumbPart',
  breadcrumbPartLast: 'last',
  separator: 'SearchBreadcrumbSeparator',
  score: 'SearchScore',
};

export interface SearchDialogProps {
  handle: Dialog.Handle<unknown>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerId: string | null;
}

export function SearchDialog({ handle, open, onOpenChange, triggerId }: SearchDialogProps) {
  const [searchValue, setSearchValue] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  const { results, defaultResults, buildResultUrl, hasQuery, isReady, isSearchPending } =
    useDocsSearch(searchValue, open ? 'open' : 'closed');
  const searchTracking = useSearchTracking({
    open,
    onOpen: () => {
      setSearchValue('');
    },
    onClose: () => {
      setSearchValue('');
    },
  });

  const searchResults = useDeferredEmptySearchResults({
    active: open && isReady && !isSearchPending,
    defaultResults,
    onResultCountChange: searchTracking.setResultCount,
    resetDelay: 200,
    results,
  });

  const handleAutocompleteEscape = React.useCallback(
    (open: boolean, eventDetails: Autocomplete.Root.ChangeEventDetails) => {
      if (!open && eventDetails.reason === 'escape-key') {
        onOpenChange(false);
      }
    },
    [onOpenChange],
  );

  const handleValueChange = React.useCallback(
    (value: string) => {
      setSearchValue(value);
      searchTracking.handleSearchValueChange(value);
    },
    [searchTracking],
  );

  const highlightedResultRef = React.useRef<SearchResult | undefined>(undefined);

  const handleItemClick = React.useCallback(() => {
    searchTracking.setSelectedResult(highlightedResultRef.current ?? null);
    onOpenChange(false);
  }, [onOpenChange, searchTracking]);

  const handleItemHighlighted = React.useCallback((item: SearchResult | undefined) => {
    highlightedResultRef.current = item;
  }, []);

  const handleKeyDownCapture = React.useCallback(
    (event: React.KeyboardEvent) => {
      handleModifiedEnterNavigation(event, highlightedResultRef.current, buildResultUrl);
    },
    [buildResultUrl],
  );

  const searchInput = (
    <div className="SearchInputRoot">
      <MagnifyingGlassIcon className="SearchInputIcon" />
      <Autocomplete.Input
        id="search-input"
        ref={inputRef}
        aria-label="Search"
        placeholder="Search"
        className="SearchInput"
        onKeyDownCapture={handleKeyDownCapture}
      />
    </div>
  );

  let searchResultsContent: React.ReactNode = null;

  if (searchResults.results.length === 0 && hasQuery && isReady && !isSearchPending) {
    searchResultsContent = (
      <Autocomplete.Status className="SearchEmptyState">No results found.</Autocomplete.Status>
    );
  } else if (searchResults.results.length > 0 && !isSearchPending) {
    searchResultsContent = (
      <SearchResultsList
        buildResultUrl={buildResultUrl}
        className="SearchList"
        classes={searchResultClasses}
        onResultNavigate={handleItemClick}
        separatorVariant="filled"
      />
    );
  }

  return (
    <Dialog.Root handle={handle} open={open} onOpenChange={onOpenChange} triggerId={triggerId}>
      <Dialog.Portal>
        <Dialog.Backdrop className="SearchBackdrop" />
        <Dialog.Viewport className="SearchViewport">
          <Dialog.Popup initialFocus={inputRef} className="SearchPopup">
            <Dialog.Title className="bui-sr-only">Search documentation</Dialog.Title>
            <Autocomplete.Root
              items={isSearchPending ? [] : searchResults.results}
              onValueChange={handleValueChange}
              onOpenChange={handleAutocompleteEscape}
              onItemHighlighted={handleItemHighlighted}
              open
              inline
              itemToStringValue={searchResultToString}
              filter={null}
              autoHighlight="always"
              keepHighlight
            >
              <div className="SearchHead">{searchInput}</div>
              <div className="SearchBody">
                <ScrollArea.Root className="SearchScrollAreaRoot">
                  <ScrollArea.Viewport className="SearchScrollAreaViewport">
                    <ScrollArea.Content style={{ minWidth: '100%' }}>
                      {searchResultsContent}
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                  <ScrollArea.Scrollbar className="SearchScrollbar">
                    <ScrollArea.Thumb className="SearchScrollbarThumb" />
                  </ScrollArea.Scrollbar>
                </ScrollArea.Root>
              </div>
              <div className="SearchFooter">
                <div className="SearchFooterHint">
                  <kbd aria-label="Enter" className="SearchFooterEnter">
                    <CornerDownLeft size={12} />
                  </kbd>
                  <span>Go to page</span>
                </div>
              </div>
            </Autocomplete.Root>
            <Dialog.Close className="SearchClose">Close</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
