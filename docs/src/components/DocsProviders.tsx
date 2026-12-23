import * as React from 'react';
import { Tooltip } from '@base-ui/react/tooltip';
import { PackageManagerSnippetProvider } from 'docs/src/blocks/PackageManagerSnippet/PackageManagerSnippetProvider';

export function DocsProviders({ children }: { children: React.ReactNode }) {
  return (
    <Tooltip.Provider delay={350}>
      <PackageManagerSnippetProvider defaultValue="npm">{children}</PackageManagerSnippetProvider>
    </Tooltip.Provider>
  );
}
