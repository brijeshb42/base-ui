'use client';

import * as React from 'react';
import type { AdditionalType } from '@mui/internal-docs-kit';
import { TypePreviews } from '../TypeRef/TypeRef';
import { Link } from '../Link';
import { Code } from '../Code';
import * as CodeBlock from '../CodeBlock';

interface AdditionalTypeView extends Pick<AdditionalType, 'id' | 'name' | 'label' | 'reExportOf'> {
  reExportHref?: string;
}

export function AdditionalTypes({ data, show }: { data: AdditionalTypeView[]; show?: string[] }) {
  const previews = React.useContext(TypePreviews);

  const hydrated = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const [canGoBack, setCanGoBack] = React.useState(false);
  React.useEffect(() => {
    const handleHashChange = () => setCanGoBack(true);
    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleBack = React.useCallback((event: React.MouseEvent) => {
    event.preventDefault();
    history.back();
  }, []);

  return (
    <React.Fragment>
      {data.map((additionalType) => (
        <div
          key={additionalType.label}
          id={additionalType.id}
          className="AdditionalTypeWrapper"
          data-shown={additionalType.id && show?.includes(additionalType.id) ? 'true' : undefined}
        >
          <h3 className="ReferenceSectionHeading AdditionalTypeHeading">
            {additionalType.name}
            <a
              href="#"
              className="AdditionalTypeBackLink"
              data-hidden={
                additionalType.id && show?.includes(additionalType.id) ? 'true' : undefined
              }
              onClick={hydrated && canGoBack ? handleBack : undefined}
            >
              {hydrated && canGoBack ? 'Back' : 'Hide'}
            </a>
          </h3>
          {additionalType.reExportOf ? (
            <p className="AdditionalTypeReExport">
              Re-Export of{' '}
              <Link href={additionalType.reExportHref ?? '#api-reference'}>
                {additionalType.reExportOf.split('.').at(-1)}
              </Link>{' '}
              props as{' '}
              <Code>
                <span className="dk-function">{additionalType.name.replaceAll('.', '')}</span>
              </Code>
            </p>
          ) : (
            <CodeBlock.Root className="AdditionalTypeCodeBlock">
              {previews[additionalType.name]}
            </CodeBlock.Root>
          )}
        </div>
      ))}
    </React.Fragment>
  );
}
