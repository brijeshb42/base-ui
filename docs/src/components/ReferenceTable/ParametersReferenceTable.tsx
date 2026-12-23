import * as React from 'react';
import { ReferenceAccordion } from './ReferenceAccordion';

export function ParametersReferenceTable(props: React.ComponentProps<typeof ReferenceAccordion>) {
  return (
    <ReferenceAccordion {...props} nameLabel="Parameter" caption="Function parameters table" />
  );
}
