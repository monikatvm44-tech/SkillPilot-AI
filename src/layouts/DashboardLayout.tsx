import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DashboardHeader } from '../components/DashboardHeader'
import { Sidebar } from '../components/Sidebar'
import { SAMPLE_USER_PROFILE } from '../data/dashboardData'

const ROUTE_META: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Overview',
    subtitle: 'Your learning momentum, milestones, and daily study tasks',
  },
  '/dashboard/roadmaps': {
    title: 'My Roadmaps',
    subtitle: 'Interactive timeline, expandable modules, tasks, and resources',
  },
  '/dashboard/tasks': {
    title: 'Daily Tasks',
    subtitle: 'Focused daily sessions across reading, practice, and projects',
  },
  '/dashboard/assistant': {
    title: 'AI Learning Assistant',
    subtitle: 'Demo study coach UI (Gemini API connects in a later stage)',
  },
  '/dashboard/progress': {
    title: 'Progress',
    subtitle: 'Weekly learning consistency and skill mastery breakdown',
  },
  '/dashboard/profile': {
    title: 'Profile',
    subtitle: 'Learner details, goals, and saved onboarding preferences',
  },
  '/dashboard/settings': {
    title: 'Settings',
    subtitle: 'Account, notifications, appearance, and integration status',
  },
}

export function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const meta = ROUTE_META[location.pathname] ?? {
    title: 'Dashboard',
    subtitle: 'SkillPilot AI learner workspace',
  }

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-white text-[#29243A]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={meta.title}
          subtitle={meta.subtitle}
          userName={SAMPLE_USER_PROFILE.fullName}
          onMenuOpen={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
