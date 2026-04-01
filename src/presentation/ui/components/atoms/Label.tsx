import type {ComponentProps} from 'react'
import {tv, VariantProps} from 'tailwind-variants'

const label = tv({
  base: 'font-medium',
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-sm',
    },
    muted: {
      true: 'text-zinc-500 dark:text-zinc-400',
    },
  },
  defaultVariants: {
    size: 'sm',
    muted: true,
  },
})

export function Label({
  size,
  muted,
  className,
  ...props
}: ComponentProps<'label'> & VariantProps<typeof label>) {
  return (
    <label
      className={label({size, muted, className})}
      {...props}
    />
  )
}