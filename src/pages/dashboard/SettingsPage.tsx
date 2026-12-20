
import {
  Bell,
  Database,
  KeyRound,
  Palette,
  ShieldCheck,
  UserCog,
  LogOut,
  Check,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Badge } from '../../components/Badge'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { AppearancePreferences } from '../../types'
import { cn } from '../../utils/cn'
import { supabase } from '../../supabase'

const INTEGRATION_ROADMAP = [
  {
    name: 'Supabase Authentication',
    detail: 'Email/password sign-in, session management, and password updates.',
    icon: KeyRound,
    status: 'Connected',
  },
  {
    name: 'Supabase PostgreSQL & Storage',
    detail: 'Persistent user profiles and learning task data.',
    icon: Database,
    status: 'Connected',
  },
  {
    name: 'Supabase Edge Functions + Google Gemini API',
    detail: 'Server-side AI roadmap generation.',
    icon: ShieldCheck,
    status: 'Planned',
  },
]

export function SettingsPage() {
  useDocumentTitle('Settings — SkillPilot AI')

  const [dailyReminders, setDailyReminders] = useLocalStorage(
    'skillpilot_daily_reminders',
    true,
  )

  const [weeklyDigest, setWeeklyDigest] = useLocalStorage(
    'skillpilot_weekly_digest',
    true,
  )

  const [milestoneAlerts, setMilestoneAlerts] = useLocalStorage(
    'skillpilot_milestone_alerts',
    true,
  )

  const [appearance, setAppearance] = useLocalStorage<AppearancePreferences>(
    'skillpilot_appearance_prefs',
    {
      accentMode: 'emerald',
      density: 'comfortable',
      showStreakBanner: true,
    },
  )

  const [email, setEmail] = useState('')
  const [authLoading, setAuthLoading] = useState(true)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [logoutLoading, setLogoutLoading] = useState(false)

  // Get logged-in user details
  useEffect(() => {
    const getAccountDetails = async () => {
      const { data, error } = await supabase.auth.getUser()

      if (!error && data.user) {
        setEmail(data.user.email ?? '')
      }

      setAuthLoading(false)
    }

    getAccountDetails()
  }, [])

  // Update account password
  const handlePasswordUpdate = async (event: FormEvent) => {
    event.preventDefault()

    setPasswordMessage('')
    setPasswordError('')

    if (password.length < 8) {
      setPasswordError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match.')
      return
    }

    setPasswordLoading(true)

    const { error } = await supabase.auth.updateUser({
      password,
    })

    if (error) {
      setPasswordError(error.message)
    } else {
      setPasswordMessage('Password updated successfully!')
      setPassword('')
      setConfirmPassword('')
    }

    setPasswordLoading(false)
  }

  // Logout
  const handleLogout = async () => {
    setLogoutLoading(true)

    const { error } = await supabase.auth.signOut()

    if (error) {
      setPasswordError(error.message)
      setLogoutLoading(false)
      return
    }

    window.location.assign('/login')
  }

  return (
    <div className="space-y-5">

      {/* Account Settings */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#E9E3FA] pb-3.5">
          <div className="flex items-center gap-2">
            <UserCog className="h-4 w-4 text-[#8B5CF6]" />
            <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
              Account Settings
            </h2>
          </div>
          <Badge tone="lavender">
            {authLoading ? 'Checking...' : email ? 'Connected' : 'Not connected'}
          </Badge>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">Account Email</p>
            <p className="mt-0.5 text-sm font-semibold text-[#29243A]">
              {authLoading ? 'Loading...' : email || 'Not available'}
            </p>
          </div>

          <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/60 p-3.5">
            <p className="text-[11px] text-[#817B91]">
              Authentication Status
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#6D4AE6]">
              {authLoading
                ? 'Checking authentication...'
                : email
                  ? 'Supabase authenticated'
                  : 'Not logged in'}
            </p>
          </div>
        </div>
      </section>

      {/* Password Management */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center gap-2 border-b border-[#E9E3FA] pb-3.5">
          <KeyRound className="h-4 w-4 text-[#8B5CF6]" />
          <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
            Password Management
          </h2>
        </div>

        <p className="mt-3 text-xs text-[#817B91]">
          Update your account password securely.
        </p>

        <form
          onSubmit={handlePasswordUpdate}
          className="mt-4 grid gap-3.5 sm:grid-cols-2"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#29243A]">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              required
              minLength={8}
              disabled={authLoading || !email || passwordLoading}
              className="w-full rounded-lg border border-[#E9E3FA] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#8B5CF6]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#29243A]">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
              minLength={8}
              disabled={authLoading || !email || passwordLoading}
              className="w-full rounded-lg border border-[#E9E3FA] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#8B5CF6]"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={authLoading || !email || passwordLoading}
              className="rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6D4AE6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </div>

          {passwordMessage && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#22A06B] sm:col-span-2">
              <Check className="h-4 w-4" />
              {passwordMessage}
            </p>
          )}

          {passwordError && (
            <p className="text-xs font-semibold text-red-600 sm:col-span-2">
              {passwordError}
            </p>
          )}
        </form>
      </section>

      {/* Notification Preferences */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#8B5CF6]" />
          <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
            Notification Preferences
          </h2>
        </div>

        <p className="mt-0.5 text-xs text-[#817B91]">
          Customize study reminders and weekly progress summaries (stored locally).
        </p>

        <div className="mt-3 divide-y divide-[#E9E3FA]">
          <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#29243A]">
                Daily study reminders
              </p>
              <p className="text-xs text-[#817B91]">
                Morning checklist summary for today's roadmap tasks.
              </p>
            </div>
            <input
              type="checkbox"
              checked={dailyReminders}
              onChange={(e) => setDailyReminders(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-[#8B5CF6]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#29243A]">
                Weekly progress recap
              </p>
              <p className="text-xs text-[#817B91]">
                Summary of hours logged, streaks, and completed modules.
              </p>
            </div>
            <input
              type="checkbox"
              checked={weeklyDigest}
              onChange={(e) => setWeeklyDigest(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-[#8B5CF6]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#29243A]">
                Milestone deadline alerts
              </p>
              <p className="text-xs text-[#817B91]">
                Heads-up before weekly module checkpoints are due.
              </p>
            </div>
            <input
              type="checkbox"
              checked={milestoneAlerts}
              onChange={(e) => setMilestoneAlerts(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-[#8B5CF6]"
            />
          </label>
        </div>
      </section>

      {/* Theme and Appearance Settings */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-[#8B5CF6]" />
          <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
            Theme &amp; Appearance
          </h2>
        </div>

        <p className="mt-0.5 text-xs text-[#817B91]">
          Clean White &amp; Lavender theme preferences saved locally.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#817B91]">
              Lavender Accent Style
            </p>

            <div className="grid grid-cols-2 gap-2">
              {([
                {
                  value: 'emerald',
                  label: 'Primary Lavender',
                  swatch: 'bg-[#8B5CF6]',
                },
                {
                  value: 'mint',
                  label: 'Deep Violet',
                  swatch: 'bg-[#6D4AE6]',
                },
              ] as const).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setAppearance((prev) => ({
                      ...prev,
                      accentMode: opt.value,
                    }))
                  }
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-all',
                    appearance.accentMode === opt.value
                      ? 'border-[#8B5CF6] bg-[#F7F5FF] text-[#6D4AE6]'
                      : 'border-[#E9E3FA] bg-white text-[#29243A]',
                  )}
                >
                  <span className={cn('h-3 w-3 rounded-full', opt.swatch)} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#817B91]">
              Layout Density
            </p>

            <div className="grid grid-cols-2 gap-2">
              {([
                { value: 'comfortable', label: 'Comfortable' },
                { value: 'compact', label: 'Compact' },
              ] as const).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setAppearance((prev) => ({
                      ...prev,
                      density: opt.value,
                    }))
                  }
                  className={cn(
                    'cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-all',
                    appearance.density === opt.value
                      ? 'border-[#8B5CF6] bg-[#F7F5FF] text-[#6D4AE6]'
                      : 'border-[#E9E3FA] bg-white text-[#29243A]',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Backend Integration Status */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
              Backend Integration Status
            </h2>
            <p className="mt-0.5 text-xs text-[#817B91]">
              Current SkillPilot backend integration progress.
            </p>
          </div>
          <Badge tone="lavender">Integration</Badge>
        </div>

        <div className="mt-4 space-y-2.5">
          {INTEGRATION_ROADMAP.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.name}
                className="flex flex-col justify-between gap-2 rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/55 p-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <div>
                    <p className="text-xs font-semibold text-[#29243A] sm:text-sm">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#817B91]">{item.detail}</p>
                  </div>
                </div>

                <Badge tone="neutral">{item.status}</Badge>
              </div>
            )
          })}
        </div>
      </section>

      {/* Logout */}
      <section className="sp-surface p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-[#29243A]">
              Logout
            </h2>
            <p className="mt-1 text-xs text-[#817B91]">
              Sign out securely from your SkillPilot account.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutLoading || authLoading || !email}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            {logoutLoading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </section>
    </div>
  )
}
