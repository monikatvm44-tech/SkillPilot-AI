import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../utils/cn'

interface LogoProps {
  to?: string
  showTagline?: boolean
  size?: 'sm' | 'md'
  variant?: 'default' | 'light'
  className?: string
}

export function Logo({
  to = '/',
  showTagline = false,
  size = 'md',
  variant = 'default',
  className,
}: LogoProps) {
  const iconBoxClass =
    size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-8 w-8 rounded-lg'
  const textClass = size === 'sm' ? 'text-base' : 'text-[17px]'

  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/40',
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex items-center justify-center shadow-xs',
          variant === 'light'
            ? 'bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-sm'
            : 'sp-lavender-gradient text-white',
          iconBoxClass,
        )}
      >
        <Compass className="h-4 w-4" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-bold tracking-tight',
            variant === 'light' ? 'text-white' : 'text-[#29243A]',
            textClass,
          )}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          SkillPilot{' '}
          <span
            className={
              variant === 'light' ? 'text-[#E9E3FA]' : 'text-[#8B5CF6]'
            }
          >
            AI
          </span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              'mt-0.5 text-[11px] font-medium',
              variant === 'light' ? 'text-[#F7F5FF]/85' : 'text-[#817B91]',
            )}
          >
            Your Goals. Your Roadmap. Your Growth.
          </span>
        ) : null}
      </span>
    </Link>
  )
}
