import type {ComponentProps} from 'react'
import {tv, VariantProps} from 'tailwind-variants'

const input = tv({
  base: `
    w-full rounded-md border bg-transparent text-sm transition-colors 
    focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none
  `,
  variants: {
    variant: {
      default: 'border-zinc-200 dark:border-zinc-700',
      error: 'border-red-500 dark:border-red-500',
    },
    size: {
      sm: 'px-2.5 py-1 text-xs',
      md: 'px-3 py-2 text-sm',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export function Input({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'input'> & VariantProps<typeof input>) {
  return (
    <input
      className={input({variant, size, className})}
      {...props}
    />
  )
}