import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { Logo } from '../components/Logo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Page Not Found — SkillPilot AI')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <Logo to="/" />
      <div className="sp-surface mt-6 max-w-md p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">
          404 Error
        </p>
        <h1 className="mt-1.5 text-xl font-bold text-[#29243A]">
          Page not found
        </h1>
        <p className="mt-1.5 text-sm text-[#817B91]">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-5 flex justify-center gap-2.5">
          <ButtonLink to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </ButtonLink>
          <ButtonLink to="/dashboard" variant="outline" size="md">
            Dashboard
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
