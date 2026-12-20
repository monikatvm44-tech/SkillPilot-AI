import { Lock, Mail, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { FormInput, PasswordInput, CheckboxField } from '../components/Input'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { AuthLayout } from '../layouts/AuthLayout'
import type { RegisterFormValues, ValidationErrors } from '../types'
import { validateRegisterForm } from '../utils/validation'
import { supabase } from '../supabase'

export function RegisterPage() {
  useDocumentTitle('Create Account — SkillPilot AI')

  const navigate = useNavigate()

  const [values, setValues] = useState<RegisterFormValues>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  })

  const [errors, setErrors] = useState<ValidationErrors<RegisterFormValues>>({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateRegisterForm(values)
    setErrors(nextErrors)
    setMessage('')

    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signUp({
        email: values.email.trim(),
        password: values.password,
        options: {
          data: {
            full_name: values.fullName.trim(),
          },
        },
      })

      if (error) throw error

      if (data.user) {
        if (data.session) {
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: data.user.id,
              full_name: values.fullName.trim(),
              email: values.email.trim(),
            })

          if (profileError) throw profileError

          navigate('/onboarding')
        } else {
          setMessage(
            'Account created! Please check your email and verify your account before logging in.'
          )
        }
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organizing your goals into a personalized learning roadmap."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <FormInput
          label="Full name"
          type="text"
          name="fullName"
          autoComplete="name"
          placeholder="Aarav Mehta"
          leftIcon={<User className="h-4 w-4" />}
          value={values.fullName}
          error={errors.fullName}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, fullName: e.target.value }))
            if (errors.fullName) {
              setErrors((prev) => ({ ...prev, fullName: undefined }))
            }
          }}
        />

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
          autoComplete="new-password"
          placeholder="Minimum 8 characters"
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

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          leftIcon={<Lock className="h-4 w-4" />}
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, confirmPassword: e.target.value }))
            if (errors.confirmPassword) {
              setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
            }
          }}
        />

        <CheckboxField
          checked={values.acceptTerms}
          error={errors.acceptTerms}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, acceptTerms: e.target.checked }))
            if (errors.acceptTerms) {
              setErrors((prev) => ({ ...prev, acceptTerms: undefined }))
            }
          }}
          label={
            <span>
              I agree to the{' '}
              <span className="font-semibold text-[#29243A]">
                Terms of Service
              </span>{' '}
              and{' '}
              <span className="font-semibold text-[#29243A]">
                Privacy Policy
              </span>
              .
            </span>
          }
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={loading}
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>

        {message && (
          <p role="status" className="rounded-lg bg-[#6D4AE6]/5 p-3 text-sm text-[#6D4AE6]">
            {message}
          </p>
        )}
      </form>

      <p className="mt-5 text-center text-xs text-[#817B91] sm:text-sm">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#6D4AE6] hover:underline"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  )
}