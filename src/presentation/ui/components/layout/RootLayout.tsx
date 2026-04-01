import type {ComponentProps} from 'react'
import {cn} from '../util'

export function RootLayout({
  className,
  children,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'w-80 min-h-40 max-h-150 flex flex-col bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100',
        className,
      )}
      {...props}
    >
      <header className="flex items-center gap-2 px-4 py-3 border-b border-zinc-200 dark:border-zinc-700">
        <img src="/icons/icon-32.png" alt="LinkedIn X" className="w-5 h-5" />
        <span className="text-sm font-semibold tracking-wide">LinkedIn X</span>
      </header>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}