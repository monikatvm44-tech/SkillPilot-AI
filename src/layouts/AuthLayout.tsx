import { ArrowLeft, CheckCircle2, Flame, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-12">
      {/* Left Lavender Gradient Visual Panel */}
      <aside className="sp-lavender-gradient relative hidden flex-col justify-between overflow-hidden p-9 text-white lg:col-span-5 lg:flex xl:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
        />

        <div className="relative z-10">
          <Logo to="/" variant="light" />
        </div>

        <div className="relative z-10 space-y-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F7F5FF]">
            <Sparkles className="h-3.5 w-3.5" />
            Personalized Learning Architecture
          </div>

          <h2 className="text-2xl font-extrabold leading-snug text-white xl:text-3xl">
            Turn clear daily habits into lasting career skills.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#F7F5FF]/90">
            SkillPilot AI organizes your goals into 30, 60, or 90-day modules
            with daily study checklists, curated resources, and progress
            tracking.
          </p>

          {/* Compact Visual Roadmap Preview Card */}
          <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#E9E3FA]">
                  Active Track Preview
                </p>
                <p className="mt-0.5 text-sm font-bold text-white">
                  Modern React &amp; TypeScript
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#6D4AE6]">
                <Flame className="h-3 w-3" />
                12d streak
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-white" />
            </div>

            <div className="mt-3 space-y-1.5 text-xs text-[#F7F5FF]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#E9E3FA]" />
                <span>Expandable weekly learning modules</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#E9E3FA]" />
                <span>Time-boxed daily reading &amp; coding tasks</span>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-[#F7F5FF]/80">
          Your Goals. Your Roadmap. Your Growth.
        </p>
      </aside>

      {/* Right Form Panel */}
      <div className="flex flex-col bg-[#F7F5FF]/40 lg:col-span-7">
        <div className="flex items-center justify-between px-4 py-4 sm:px-8">
          <div className="lg:hidden">
            <Logo to="/" size="sm" />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#817B91] transition-colors hover:text-[#6D4AE6]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center px-4 py-6 sm:px-8">
          <div className="w-full max-w-md">
            <div className="sp-surface p-6 sm:p-7">
              <div className="mb-5 space-y-1">
                <h1 className="text-xl font-bold text-[#29243A] sm:text-2xl">
                  {title}
                </h1>
                <p className="text-xs text-[#817B91] sm:text-sm">{subtitle}</p>
              </div>
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
