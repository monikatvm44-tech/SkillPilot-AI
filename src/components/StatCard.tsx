import type { ReactNode } from 'react'
import { cn } from '../utils/cn'

interface StatCardProps {
  label: string
  value: string | number
  helper: string
  icon: ReactNode
  accent?: 'emerald' | 'mint' | 'lavender' | 'neutral'
  badge?: string
  className?: string
}

const ACCENT_ICON_CLASSES = {
  emerald: 'sp-lavender-gradient text-white border-transparent',
  lavender: 'sp-lavender-gradient text-white border-transparent',
  mint: 'bg-[#F7F5FF] text-[#8B5CF6] border-[#E9E3FA]',
  neutral: 'bg-[#F7F5FF]/60 text-[#29243A] border-[#E9E3FA]',
}

export function StatCard({
  label,
  value,
  helper,
  icon,
  accent = 'mint',
  badge,
  className,
}: StatCardProps) {
  return (
    <div className={cn('sp-surface sp-surface-hover p-4', className)}>
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            'inline-flex h-9 w-9 items-center justify-center rounded-lg border',
            ACCENT_ICON_CLASSES[accent],
          )}
        >
          {icon}
        </span>
        {badge ? (
          <span className="rounded-full border border-[#E9E3FA] bg-[#F7F5FF] px-2 py-0.5 text-[11px] font-semibold text-[#6D4AE6]">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="mt-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#817B91]">
          {label}
        </p>
        <p
          className="mt-0.5 text-xl font-bold text-[#29243A]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {value}
        </p>
        <p className="mt-0.5 text-xs text-[#817B91]">{helper}</p>
      </div>
    </div>
  )
}
