import type {ComponentProps} from 'react'
import {tv, VariantProps} from 'tailwind-variants'

const chip = tv({
  base: `
    inline-flex items-center rounded-full border text-xs transition-colors 
    focus:outline-none disabled:opacity-50 disabled:pointer-events-none
  `,
  variants: {
    selected: {
      true: 'bg-blue-600 border-blue-600 text-white',
      false: 'border-zinc-200 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-500',
    },
    size: {
      sm: 'px-2 py-0.5',
      md: 'px-2.5 py-1',
    },
  },
  defaultVariants: {
    selected: false,
    size: 'md',
  },
})

export function Chip({
  selected,
  size,
  className,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof chip>) {
  return (
    <button
      type="button"
      className={chip({selected, size, className})}
      {...props}
    />
  )
}