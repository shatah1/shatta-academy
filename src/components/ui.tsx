import { type ReactNode } from 'react'
import { cn } from './utils'

export function Card({ className, children, ...rest }: { className?: string; children: ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_30px_80px_rgba(0,0,0,0.25)]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

export function Button({
  className,
  children,
  variant = 'primary',
  type = 'button',
  ...rest
}: {
  className?: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'danger'
  type?: 'button' | 'submit'
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 disabled:opacity-50 disabled:cursor-not-allowed'
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-b from-red-500 to-red-600 text-white hover:from-red-400 hover:to-red-600'
      : variant === 'danger'
        ? 'bg-red-500/15 text-red-200 hover:bg-red-500/25 border border-red-500/30'
        : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
  return (
    <button type={type} className={cn(base, styles, className)} {...rest}>
      {children}
    </button>
  )
}

export function Input({
  className,
  ...rest
}: { className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-red-500/60',
        className,
      )}
      {...rest}
    />
  )
}

export function Select({
  className,
  ...rest
}: { className?: string } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-red-500/60',
        className,
      )}
      {...rest}
    />
  )
}

export function Textarea({
  className,
  ...rest
}: { className?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-red-500/60',
        className,
      )}
      {...rest}
    />
  )
}

export function Badge({
  className,
  children,
  tone = 'neutral',
}: {
  className?: string
  children: ReactNode
  tone?: 'neutral' | 'red' | 'green' | 'blue' | 'amber'
}) {
  const map: Record<string, string> = {
    neutral: 'bg-white/5 text-white/80 border-white/10',
    red: 'bg-red-500/15 text-red-200 border-red-500/25',
    green: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/25',
    blue: 'bg-sky-500/15 text-sky-200 border-sky-500/25',
    amber: 'bg-amber-500/15 text-amber-200 border-amber-500/25',
  }
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs', map[tone], className)}>
      {children}
    </span>
  )
}
