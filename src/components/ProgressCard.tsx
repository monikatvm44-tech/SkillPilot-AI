import { cn } from '../utils/cn'

interface ProgressCardProps {
  title: string
  subtitle?: string
  percentage: number
  completedLabel: string
  targetLabel?: string
  className?: string
}

export function ProgressCard({
  title,
  subtitle,
  percentage,
  completedLabel,
  targetLabel,
  className,
}: ProgressCardProps) {
  const clamped = Math.max(0, Math.min(100, percentage))

  return (
    <div className={cn('sp-surface p-4 sm:p-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-[#817B91]">{subtitle}</p>
          ) : null}
        </div>
        <span
          className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF] px-2.5 py-0.5 text-xs font-bold text-[#6D4AE6]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {clamped}%
        </span>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
        <div
          className="sp-lavender-gradient h-full rounded-full transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#817B91]">
        <span>{completedLabel}</span>
        {targetLabel ? (
          <span className="font-semibold text-[#29243A]">{targetLabel}</span>
        ) : null}
      </div>
    </div>
  )
}
