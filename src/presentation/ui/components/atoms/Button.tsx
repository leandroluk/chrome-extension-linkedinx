import type {ComponentProps} from 'react'
import {tv, VariantProps} from 'tailwind-variants'

const button = tv({
  base: `
    inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors 
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 
    disabled:opacity-50 disabled:pointer-events-none
  `,
  variants: {
    variant: {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      outline: 'border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800',
      ghost: 'hover:bg-zinc-100 dark:hover:bg-zinc-800',
      danger: 'bg-red-600 hover:bg-red-700 text-white',
    },
    size: {
      sm: 'px-2.5 py-1 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    },
    full: {
      true: 'w-full',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})


export function Button({
  variant,
  size,
  full,
  className,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof button>) {
  return (
    <button
      className={button({variant, size, full, className})}
      {...props}
    />
  )
}