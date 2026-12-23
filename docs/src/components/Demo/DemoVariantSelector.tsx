'use client';

import type { DemoVariant } from '@mui/internal-docs-kit';
import * as Select from 'docs/src/components/Select';

interface VariantSelectorProps {
  variants: DemoVariant[];
  selectedVariant: string;
  selectVariant: (name: string) => void;
}

export function DemoVariantSelector({
  variants,
  selectedVariant,
  selectVariant,
}: VariantSelectorProps) {
  return (
    <Select.Root
      items={Object.fromEntries(variants.map(({ name, label }) => [name, label]))}
      value={selectedVariant}
      onValueChange={(value) => {
        if (value !== null) {
          selectVariant(value);
        }
      }}
    >
      <Select.Trigger aria-label="Styling method" />
      <Select.Popup>
        {variants.map(({ name, label }) => (
          <Select.Item key={name} value={name}>
            {label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
}
