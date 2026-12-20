import { Eye, EyeOff } from 'lucide-react'
import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '../utils/cn'

interface BaseInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string
  error?: string
  hint?: string
  leftIcon?: ReactNode
}

export function FormInput({
  label,
  error,
  hint,
  leftIcon,
  className,
  id,
  ...props
}: BaseInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[#29243A]"
      >
        {label}
      </label>
      <div className="relative">
        {leftIcon ? (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#817B91]">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          className={cn(
            'h-10 w-full rounded-lg border bg-white px-3 text-sm text-[#29243A] placeholder:text-[#817B91]/70 transition-colors focus:outline-none focus:ring-2',
            Boolean(leftIcon) && 'pl-9.5',
            error
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
              : 'border-[#E9E3FA] focus:border-[#8B5CF6] focus:ring-[#8B5CF6]/15',
            className,
          )}
          {...props}
        />
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-xs text-[#817B91]">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function PasswordInput({
  label,
  error,
  hint,
  leftIcon,
  className,
  id,
  ...props
}: BaseInputProps) {
  const [visible, setVisible] = useState(false)
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[#29243A]"
      >
        {label}
      </label>
      <div className="relative">
        {leftIcon ? (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#817B91]">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          className={cn(
            'h-10 w-full rounded-lg border bg-white pr-10 pl-3 text-sm text-[#29243A] placeholder:text-[#817B91]/70 transition-colors focus:outline-none focus:ring-2',
            Boolean(leftIcon) && 'pl-9.5',
            error
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
              : 'border-[#E9E3FA] focus:border-[#8B5CF6] focus:ring-[#8B5CF6]/15',
            className,
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-2 flex items-center rounded-md px-1.5 text-[#817B91] hover:text-[#29243A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/40 cursor-pointer"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-xs text-[#817B91]">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

interface CheckboxFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode
  error?: string
}

export function CheckboxField({
  label,
  error,
  id,
  className,
  ...props
}: CheckboxFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="space-y-1">
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex items-start gap-2.5 text-sm text-[#29243A] cursor-pointer select-none',
          className,
        )}
      >
        <input
          id={inputId}
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-[#E9E3FA] text-[#8B5CF6] accent-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/30 cursor-pointer"
          {...props}
        />
        <span className="leading-snug text-[#817B91]">{label}</span>
      </label>
      {error ? (
        <p className="text-xs font-medium text-rose-600">{error}</p>
      ) : null}
    </div>
  )
}
