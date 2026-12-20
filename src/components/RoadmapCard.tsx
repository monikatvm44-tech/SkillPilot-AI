import { ArrowRight, Calendar, Layers } from 'lucide-react'
import type { Roadmap } from '../types'
import { Badge } from './Badge'
import { ButtonLink } from './Button'

interface RoadmapCardProps {
  roadmap: Roadmap
  actionTo?: string
  actionLabel?: string
}

export function RoadmapCard({
  roadmap,
  actionTo = '/dashboard/roadmaps',
  actionLabel = 'View Roadmap',
}: RoadmapCardProps) {
  const statusBadge =
    roadmap.status === 'completed'
      ? { label: 'Completed', tone: 'success' as const }
      : roadmap.status === 'active'
        ? { label: 'Active Plan', tone: 'lavender' as const }
        : { label: 'Planned', tone: 'neutral' as const }

  return (
    <article className="sp-surface sp-surface-hover flex h-full flex-col p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone={statusBadge.tone}>{statusBadge.label}</Badge>
        <span className="text-[11px] font-medium text-[#817B91]">
          {roadmap.category}
        </span>
      </div>

      <h3 className="mt-3 text-base font-bold text-[#29243A]">
        {roadmap.title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#817B91]">
        {roadmap.goal}
      </p>

      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#29243A]">
            {roadmap.completedTasks} of {roadmap.totalTasks} tasks completed
          </span>
          <span className="font-bold text-[#6D4AE6]">{roadmap.progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
          <div
            className="sp-lavender-gradient h-full rounded-full"
            style={{ width: `${roadmap.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9E3FA] pt-3 text-xs text-[#817B91]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
            Day {roadmap.currentDay}/{roadmap.durationDays}
          </span>
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" />
            {roadmap.modules.length} modules
          </span>
        </div>
        <ButtonLink to={actionTo} variant="ghost" size="sm" className="px-2">
          {actionLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </ButtonLink>
      </div>
    </article>
  )
}
