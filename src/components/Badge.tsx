import type { ReactNode } from 'react'
import { cn } from '../utils/cn'

type BadgeTone = 'lavender' | 'emerald' | 'success' | 'neutral'

const TONE_CLASSES: Record<BadgeTone, string> = {
  lavender: 'bg-[#F7F5FF] text-[#6D4AE6] border-[#E9E3FA]',
  emerald: 'bg-[#F7F5FF] text-[#6D4AE6] border-[#E9E3FA]',
  success: 'bg-[#22A06B]/10 text-[#22A06B] border-[#22A06B]/20',
  neutral: 'bg-white text-[#817B91] border-[#E9E3FA]',
}

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

export function Badge({
  children,
  tone = 'lavender',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
