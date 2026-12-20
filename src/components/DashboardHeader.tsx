import { Menu, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from './Button'

interface DashboardHeaderProps {
  title: string
  subtitle?: string
  userName: string
  onMenuOpen: () => void
}

export function DashboardHeader({
  title,
  subtitle,
  userName,
  onMenuOpen,
}: DashboardHeaderProps) {
  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 border-b border-[#E9E3FA] bg-white/95 backdrop-blur-md">
      <div className="flex h-15 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuOpen}
            aria-label="Open dashboard navigation"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E9E3FA] text-[#29243A] hover:bg-[#F7F5FF] lg:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold text-[#29243A] sm:text-lg">
              {title}
            </h1>
            {subtitle ? (
              <p className="hidden truncate text-xs text-[#817B91] sm:block">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <ButtonLink to="/onboarding" variant="primary" size="sm">
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Create Roadmap</span>
            <span className="sm:hidden">New</span>
          </ButtonLink>

          <Link
            to="/dashboard/profile"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/70 px-2 py-1 transition-colors hover:border-[#D4C8F7]"
          >
            <span className="sp-lavender-gradient flex h-6.5 w-6.5 items-center justify-center rounded-md text-[11px] font-semibold text-white">
              {initials}
            </span>
            <span className="hidden text-xs font-semibold text-[#29243A] md:inline">
              {userName}
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}
