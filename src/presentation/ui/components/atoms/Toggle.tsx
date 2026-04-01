import type {ComponentProps} from 'react'
import {FiCheck, FiMinus} from 'react-icons/fi'
import {tv, VariantProps} from 'tailwind-variants'

const toggle = tv({
  base: `
    w-full flex items-center justify-between rounded-md border px-3 py-2 text-sm 
    transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none
  `,
  variants: {
    checked: {
      true: 'bg-blue-600 border-blue-600 text-white',
      false: 'border-zinc-200 dark:border-zinc-700 hover:border-blue-400',
    },
  },
  defaultVariants: {
    checked: false,
  },
})

export function Toggle({
  label,
  checked,
  onChange,
  className,
  ...props
}: Omit<ComponentProps<'button'>, 'onChange'> & VariantProps<typeof toggle> & {
  label: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={toggle({checked, className})}
      {...props}
    >
      <span>{label}</span>
      <span>{checked ? <FiCheck /> : <FiMinus />}</span>
    </button>
  )
}