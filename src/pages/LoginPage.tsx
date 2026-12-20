import { Info, Lock, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { CheckboxField, FormInput, PasswordInput } from '../components/Input'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { AuthLayout } from '../layouts/AuthLayout'
import type { LoginFormValues, ValidationErrors } from '../types'
import { validateLoginForm } from '../utils/validation'
import { supabase } from '../supabase'

export function LoginPage() {
  useDocumentTitle('Login — SkillPilot AI')

  const navigate = useNavigate()

  const [values, setValues] = useState<LoginFormValues>({
    email: '',
    password: '',
    rememberMe: true,
  })

  const [errors, setErrors] = useState<ValidationErrors<LoginFormValues>>({})
  const [forgotNotice, setForgotNotice] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateLoginForm(values)
    setErrors(nextErrors)
    setMessage('')

    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email.trim(),
        password: values.password,
      })

      if (error) throw error

      navigate('/dashboard')
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your personalized learning roadmap."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <FormInput
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="h-4 w-4" />}
          value={values.email}
          error={errors.email}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, email: e.target.value }))
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: undefined }))
            }
          }}
        />

        <PasswordInput
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          leftIcon={<Lock className="h-4 w-4" />}
          value={values.password}
          error={errors.password}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, password: e.target.value }))
            if (errors.password) {
              setErrors((prev) => ({ ...prev, password: undefined }))
            }
          }}
        />

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <CheckboxField
            label="Remember me"
            checked={values.rememberMe}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, rememberMe: e.target.checked }))
            }
          />

          <button
            type="button"
            onClick={() => setForgotNotice((prev) => !prev)}
            className="text-xs font-semibold text-[#6D4AE6] hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        {forgotNotice && (
          <div className="flex items-start gap-2 rounded-lg border border-[#E9E3FA] bg-[#F7F5FF] p-3 text-xs text-[#29243A]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
            <span>
              Password recovery will be connected in a later step.
            </span>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" fullWidth>
          {loading ? 'Logging in...' : 'Login'}
        </Button>

        {message && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {message}
          </p>
        )}
      </form>

      <p className="mt-5 text-center text-xs text-[#817B91] sm:text-sm">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-[#6D4AE6] hover:underline"
        >
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}