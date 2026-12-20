import type {
  LoginFormValues,
  RegisterFormValues,
  ValidationErrors,
} from '../types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim()
  if (!trimmed) {
    return 'Email address is required.'
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.'
  }
  return undefined
}

export function validateLoginForm(
  values: LoginFormValues,
): ValidationErrors<LoginFormValues> {
  const errors: ValidationErrors<LoginFormValues> = {}

  const emailError = validateEmail(values.email)
  if (emailError) {
    errors.email = emailError
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

export function validateRegisterForm(
  values: RegisterFormValues,
): ValidationErrors<RegisterFormValues> {
  const errors: ValidationErrors<RegisterFormValues> = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.'
  }

  const emailError = validateEmail(values.email)
  if (emailError) {
    errors.email = emailError
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  if (!values.acceptTerms) {
    errors.acceptTerms = 'You must accept the terms and conditions to continue.'
  }

  return errors
}
