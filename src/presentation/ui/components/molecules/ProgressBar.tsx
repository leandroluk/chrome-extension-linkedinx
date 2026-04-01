import type {ComponentProps} from 'react'
import {cn} from '../util'

export function ProgressBar({
  value,
  label,
  className,
  ...props
}: ComponentProps<'div'> & {
  value: number
  label?: string
}) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('flex flex-col gap-1', className)} {...props}>
      {label && (
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{label}</span>
      )}
      <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-1.5">
        <div
          className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
          style={{width: `${clamped}%`}}
        />
      </div>
      <span className="text-xs text-center text-zinc-500 dark:text-zinc-400">
        {clamped}%
      </span>
    </div>
  )
}