
import { Check, Edit3, Mail, Target, User } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Badge } from '../../components/Badge'
import { Button, ButtonLink } from '../../components/Button'
import { FormInput } from '../../components/Input'
import { SAMPLE_USER_PROFILE } from '../../data/dashboardData'
import { INITIAL_ONBOARDING_PROFILE } from '../../data/onboardingData'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { supabase } from '../../supabase'
import type { OnboardingProfile } from '../../types'

interface LocalProfileInfo {
  fullName: string
  roleLabel: string
  currentGoal: string
}

export function ProfilePage() {
  useDocumentTitle('Profile — SkillPilot AI')

  const [onboarding] = useLocalStorage<OnboardingProfile>(
    'skillpilot_onboarding_profile',
    INITIAL_ONBOARDING_PROFILE,
  )

  const [profileInfo, setProfileInfo] = useState<LocalProfileInfo>({
    fullName: SAMPLE_USER_PROFILE.fullName,
    roleLabel: SAMPLE_USER_PROFILE.roleLabel,
    currentGoal: SAMPLE_USER_PROFILE.currentGoal,
  })

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedNotice, setSavedNotice] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Fetch logged-in user's profile from Supabase
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      setErrorMessage('')

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()

      if (authError || !user) {
        setErrorMessage('Unable to identify logged-in user. Please login again.')
        setLoading(false)
        return
      }

      setEmail(user.email ?? '')

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, email, role_label, current_goal')
        .eq('id', user.id)
        .maybeSingle()

      if (error) {
        setErrorMessage(error.message)
        setLoading(false)
        return
      }

      setProfileInfo({
        fullName:
          data?.full_name ||
          user.user_metadata?.full_name ||
          SAMPLE_USER_PROFILE.fullName,
        roleLabel: data?.role_label || SAMPLE_USER_PROFILE.roleLabel,
        currentGoal: data?.current_goal || SAMPLE_USER_PROFILE.currentGoal,
      })

      setEmail(data?.email || user.email || '')
      setLoading(false)
    }

    fetchProfile()
  }, [])

  const initials = profileInfo.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  // Save profile details to Supabase
  const handleSave = async (event: FormEvent) => {
    event.preventDefault()

    setSaving(true)
    setSavedNotice(false)
    setErrorMessage('')

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      setErrorMessage('Please login again to update your profile.')
      setSaving(false)
      return
    }

    const { error } = await supabase
      .from('profiles')
      .upsert(
        {
          id: user.id,
          full_name: profileInfo.fullName.trim(),
          email: user.email,
          role_label: profileInfo.roleLabel.trim(),
          current_goal: profileInfo.currentGoal.trim(),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' },
      )

    if (error) {
      setErrorMessage(error.message)
    } else {
      setSavedNotice(true)
    }

    setSaving(false)
  }

  return (
    <div className="space-y-5">
      {/* Profile Summary Header */}
      <section className="sp-surface bg-gradient-to-r from-white to-[#F7F5FF]/65 p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="sp-lavender-gradient flex h-13 w-13 items-center justify-center rounded-xl text-base font-bold text-white shadow-xs">
              {initials || 'SP'}
            </span>

            <div>
              <h2 className="text-lg font-bold text-[#29243A] sm:text-xl">
                {loading ? 'Loading profile...' : profileInfo.fullName}
              </h2>

              <p className="text-xs text-[#817B91] sm:text-sm">
                {profileInfo.roleLabel}
              </p>

              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#817B91]">
                <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {email}
              </p>
            </div>
          </div>

          <ButtonLink to="/onboarding" variant="outline" size="sm">
            <Edit3 className="h-3.5 w-3.5" />
            Update Onboarding Profile
          </ButtonLink>
        </div>
      </section>

      {/* Editable Learner Info */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E9E3FA] pb-3.5">
          <div>
            <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
              User Profile Information
            </h3>

            <p className="mt-0.5 text-xs text-[#817B91]">
              Your profile information is saved in Supabase
            </p>
          </div>

          <Badge tone="lavender">Supabase</Badge>
        </div>

        <form onSubmit={handleSave} className="mt-4 grid gap-3.5 sm:grid-cols-2">
          <FormInput
            label="Full name"
            value={profileInfo.fullName}
            onChange={(e) =>
              setProfileInfo((prev) => ({
                ...prev,
                fullName: e.target.value,
              }))
            }
          />

          <FormInput
            label="Role / Title"
            value={profileInfo.roleLabel}
            onChange={(e) =>
              setProfileInfo((prev) => ({
                ...prev,
                roleLabel: e.target.value,
              }))
            }
          />

          <div className="sm:col-span-2">
            <FormInput
              label="Primary career or learning goal"
              value={profileInfo.currentGoal}
              onChange={(e) =>
                setProfileInfo((prev) => ({
                  ...prev,
                  currentGoal: e.target.value,
                }))
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading || saving}
            >
              {saving ? 'Saving...' : 'Save Profile Changes'}
            </Button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#22A06B]">
                <Check className="h-4 w-4" />
                Saved successfully!
              </span>
            )}
          </div>

          {errorMessage && (
            <p className="text-sm text-red-600 sm:col-span-2">
              {errorMessage}
            </p>
          )}
        </form>
      </section>

      {/* Learning Preferences Summary */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#E9E3FA] pb-3.5">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-[#8B5CF6]" />

            <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
              Learning Preferences
            </h3>
          </div>

          <Badge tone="lavender">From Onboarding</Badge>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Learner Type</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold capitalize text-[#29243A]">
              <User className="h-3.5 w-3.5 text-[#8B5CF6]" />
              {onboarding.userType || 'Not set'}
            </p>
          </div>

          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Category / Domain</p>
            <p className="mt-0.5 text-sm font-bold text-[#29243A]">
              {onboarding.category || 'Not set'}
            </p>
          </div>

          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Skill Level</p>
            <p className="mt-0.5 text-sm font-bold capitalize text-[#29243A]">
              {onboarding.experienceLevel || 'Not set'}
            </p>
          </div>

          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Daily Learning Hours</p>
            <p className="mt-0.5 text-sm font-bold text-[#29243A]">
              {onboarding.dailyHours} hour(s) / day
            </p>
          </div>

          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Preferred Duration</p>
            <p className="mt-0.5 text-sm font-bold text-[#29243A]">
              {onboarding.durationDays ?? 60} days
            </p>
          </div>

          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Existing Skills</p>
            <p className="mt-0.5 text-sm font-bold text-[#29243A]">
              {onboarding.existingSkills.length > 0
                ? onboarding.existingSkills.join(', ')
                : 'None listed'}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
