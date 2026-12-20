import {
  BarChart3,
  Bot,
  CheckSquare,
  Flame,
  LayoutDashboard,
  Map,
  Settings,
  User,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { SAMPLE_USER_PROFILE } from '../data/dashboardData'
import { cn } from '../utils/cn'
import { Logo } from './Logo'

const SIDEBAR_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Roadmaps', to: '/dashboard/roadmaps', icon: Map, end: false },
  {
    label: 'Daily Tasks',
    to: '/dashboard/tasks',
    icon: CheckSquare,
    end: false,
  },
  {
    label: 'AI Learning Assistant',
    to: '/dashboard/assistant',
    icon: Bot,
    end: false,
  },
  { label: 'Progress', to: '/dashboard/progress', icon: BarChart3, end: false },
  { label: 'Profile', to: '/dashboard/profile', icon: User, end: false },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings, end: false },
]

interface SidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-15 items-center justify-between border-b border-[#E9E3FA] px-4">
          <Logo to="/" size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#817B91] hover:bg-[#F7F5FF] hover:text-[#29243A] lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Dashboard navigation" className="space-y-1 p-3">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-[#F7F5FF] text-[#6D4AE6] border border-[#E9E3FA]'
                      : 'text-[#817B91] hover:bg-[#F7F5FF]/70 hover:text-[#29243A] border border-transparent',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="p-3.5">
        <div className="rounded-xl border border-[#E9E3FA] bg-[#F7F5FF] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6D4AE6]">
            <Flame className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>{SAMPLE_USER_PROFILE.streakDays}-Day Learning Streak</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[#817B91]">
            Sample workspace preview. Backend auth &amp; Gemini AI connect in
            later stages.
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[#E9E3FA] bg-white lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile slide-over */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#29243A]/25 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-68 max-w-[85vw] flex-col bg-white shadow-xl">
            {navContent}
          </aside>
        </div>
      ) : null}
    </>
  )
}
