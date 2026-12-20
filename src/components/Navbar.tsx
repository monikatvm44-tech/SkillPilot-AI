import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../utils/cn'
import { ButtonLink } from './Button'
import { Logo } from './Logo'

const NAV_LINKS = [
  { label: 'Home', to: '/#home' },
  { label: 'Features', to: '/#features' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'About', to: '/#about' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const handleNavClick = (to: string) => {
    setMobileOpen(false)
    if (to.startsWith('/#') && location.pathname === '/') {
      const id = to.slice(2)
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9E3FA] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo to="/" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => handleNavClick(item.to)}
              className="text-sm font-medium text-[#817B91] transition-colors hover:text-[#6D4AE6]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ButtonLink to="/login" variant="ghost" size="sm">
            Login
          </ButtonLink>
          <ButtonLink to="/register" variant="primary" size="sm">
            Get Started
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E9E3FA] text-[#29243A] hover:bg-[#F7F5FF] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <div
        className={cn(
          'border-t border-[#E9E3FA] bg-white px-4 pb-4 pt-2.5 md:hidden',
          mobileOpen ? 'block' : 'hidden',
        )}
      >
        <nav className="flex flex-col space-y-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => handleNavClick(item.to)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#29243A] hover:bg-[#F7F5FF]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-3 flex flex-col gap-2 border-t border-[#E9E3FA] pt-3">
          <ButtonLink
            to="/login"
            variant="outline"
            fullWidth
            onClick={() => setMobileOpen(false)}
          >
            Login
          </ButtonLink>
          <ButtonLink
            to="/register"
            variant="primary"
            fullWidth
            onClick={() => setMobileOpen(false)}
          >
            Get Started
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
