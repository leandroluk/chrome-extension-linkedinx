import type {ComponentProps} from 'react'
import {Label} from '../atoms/Label'
import {cn} from '../util'

export function FormField({
  label,
  htmlFor,
  error,
  className,
  children,
  ...props
}: ComponentProps<'div'> & {
  label: string
  htmlFor?: string
  error?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1', className)} {...props}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && (
        <span className="text-xs text-red-500">{error}</span>
      )}
    </div>
  )
}