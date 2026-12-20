import {
  CheckSquare,
  Compass,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import type { FeatureItem } from '../types'
import { cn } from '../utils/cn'
import { Badge } from './Badge'

const ICON_MAP = {
  sparkles: Sparkles,
  checkSquare: CheckSquare,
  trendingUp: TrendingUp,
  compass: Compass,
  layers: Layers,
}

interface FeatureCardProps {
  feature: FeatureItem
  className?: string
}

export function FeatureCard({ feature, className }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.icon]
  const isWide = feature.bentoSpan === 'wide'

  return (
    <article
      className={cn(
        'sp-surface sp-surface-hover flex h-full flex-col justify-between p-4 sm:p-5',
        className,
      )}
    >
      <div>
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <span
            className={cn(
              'inline-flex h-9 w-9 items-center justify-center rounded-lg border',
              isWide
                ? 'sp-lavender-gradient border-transparent text-white'
                : 'border-[#E9E3FA] bg-[#F7F5FF] text-[#8B5CF6]',
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
          <Badge tone="lavender">{feature.tag}</Badge>
        </div>
        <h3 className="text-base font-bold text-[#29243A]">{feature.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#817B91] sm:text-sm">
          {feature.description}
        </p>
      </div>

      {feature.highlightMetric ? (
        <div className="mt-3.5 flex items-center gap-2 rounded-lg border border-[#E9E3FA] bg-[#F7F5FF] px-3 py-1.5 text-[11px] font-medium text-[#6D4AE6]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
          <span>{feature.highlightMetric}</span>
        </div>
      ) : null}
    </article>
  )
}
