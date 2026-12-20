import { Check, Clock } from 'lucide-react'
import type { LearningTask } from '../types'
import { cn } from '../utils/cn'
import { Badge } from './Badge'

interface TaskCardProps {
  task: LearningTask
  onToggle?: (taskId: string) => void
  showRoadmap?: boolean
}

export function TaskCard({
  task,
  onToggle,
  showRoadmap = true,
}: TaskCardProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border p-3 transition-all',
        task.completed
          ? 'border-[#E9E3FA] bg-[#F7F5FF]/60'
          : 'border-[#E9E3FA] bg-white hover:border-[#D4C8F7]',
      )}
    >
      <button
        type="button"
        onClick={() => onToggle?.(task.id)}
        aria-pressed={task.completed}
        aria-label={
          task.completed
            ? `Mark "${task.title}" as incomplete`
            : `Mark "${task.title}" as complete`
        }
        className={cn(
          'mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-all cursor-pointer',
          task.completed
            ? 'border-[#22A06B] bg-[#22A06B] text-white'
            : 'border-[#D4C8F7] bg-white hover:border-[#8B5CF6]',
        )}
      >
        {task.completed ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-xs font-medium sm:text-sm',
            task.completed
              ? 'text-[#817B91] line-through'
              : 'text-[#29243A]',
          )}
        >
          {task.title}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-[#817B91]">
          <Badge tone={task.completed ? 'success' : 'lavender'}>
            {task.type}
          </Badge>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 text-[#8B5CF6]" />
            {task.durationMinutes} min
          </span>
          {showRoadmap ? <span>· {task.roadmapTitle}</span> : null}
          <span className="ml-auto font-medium text-[#817B91]">
            {task.dueLabel}
          </span>
        </div>
      </div>
    </div>
  )
}
