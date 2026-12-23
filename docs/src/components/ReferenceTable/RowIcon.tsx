'use client';

import * as React from 'react';

// Keep this a client component: rendered on the server, the SVG is serialized into every row.
export function RowIcon() {
  return (
    <svg
      className="AccordionIcon ReferenceIcon"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
    >
      <path d="M1 3.5L5 7.5L9 3.5" stroke="currentColor" />
    </svg>
  );
}
