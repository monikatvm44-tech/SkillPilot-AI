import { Link } from 'react-router-dom'
import { Logo } from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-[#E9E3FA] bg-[#F7F5FF]/45">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <Logo to="/" showTagline />
            <p className="max-w-md text-xs leading-relaxed text-[#817B91] sm:text-sm">
              SkillPilot AI helps students, graduates, and working professionals
              turn ambitious career goals into focused daily learning roadmaps.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#29243A]">
              Platform
            </h3>
            <ul className="space-y-2 text-xs text-[#817B91] sm:text-sm">
              <li>
                <Link to="/#features" className="hover:text-[#6D4AE6]">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-[#6D4AE6]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-[#6D4AE6]">
                  About &amp; Benefits
                </Link>
              </li>
              <li>
                <Link to="/onboarding" className="hover:text-[#6D4AE6]">
                  Roadmap Builder
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#29243A]">
              Workspace
            </h3>
            <ul className="space-y-2 text-xs text-[#817B91] sm:text-sm">
              <li>
                <Link to="/dashboard" className="hover:text-[#6D4AE6]">
                  Dashboard Preview
                </Link>
              </li>
              <li>
                <Link to="/dashboard/roadmaps" className="hover:text-[#6D4AE6]">
                  Roadmap Explorer
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#6D4AE6]">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#6D4AE6]">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#E9E3FA] pt-5 text-xs text-[#817B91] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} SkillPilot AI. All rights reserved.</p>
          <p>Clean White &amp; Lavender UI · Sample data preview</p>
        </div>
      </div>
    </footer>
  )
}
