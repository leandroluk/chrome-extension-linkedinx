import type {ComponentProps} from 'react';
import {Chip} from '../atoms/Chip';

export function ChipGroup<T extends string>({
  options,
  selected,
  onChange,
  className,
  ...props
}: {
  options: Array<{label: string; value: T}>
  selected: T[]
  onChange: (value: T) => void
} & Omit<ComponentProps<'div'>, 'onChange'>) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className ?? ''}`} {...props}>
      {options.map(o => (
        <Chip
          key={o.value}
          selected={selected.includes(o.value)}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </Chip>
      ))}
    </div>
  )
}