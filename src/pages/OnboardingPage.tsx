
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  Clock,
  GraduationCap,
  Plus,
  Sparkles,
  Target,
  X,
} from 'lucide-react'

import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'

import {
  DAILY_HOURS_OPTIONS,
  DURATION_OPTIONS,
  EXPERIENCE_LEVEL_OPTIONS,
  INITIAL_ONBOARDING_PROFILE,
  LEARNING_CATEGORIES,
  LEARNING_GOAL_OPTIONS,
  SUGGESTED_SKILLS,
  USER_TYPE_OPTIONS,
} from '../data/onboardingData'

import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { OnboardingProfile } from '../types'
import { cn } from '../utils/cn'
import { supabase } from '../supabase'

const TOTAL_STEPS = 7

const STEP_META = [
  {
    title: 'Who are you?',
    subtitle:
      'Tell us your current stage so pacing and milestones fit your week.',
  },
  {
    title: 'What is your primary learning goal?',
    subtitle:
      'We structure project depth and checkpoints around your core objective.',
  },
  {
    title: 'Choose your category or domain',
    subtitle:
      'Pick the primary track you want to focus on first.',
  },
  {
    title: 'Select your current skill level',
    subtitle:
      'Start at the right depth without repeating concepts you already know.',
  },
  {
    title: 'Add your existing skills',
    subtitle:
      'Select familiar tools or enter custom skills from your background.',
  },
  {
    title: 'Daily available learning hours',
    subtitle:
      'Set a realistic daily block you can maintain consistently.',
  },
  {
    title: 'Preferred roadmap duration',
    subtitle:
      'Choose a 30, 60, or 90-day timeline before generating your preview.',
  },
]

export function OnboardingPage() {
  useDocumentTitle('Guided Onboarding — SkillPilot AI')

  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [profile, setProfile] = useLocalStorage<OnboardingProfile>(
    'skillpilot_onboarding_profile',
    INITIAL_ONBOARDING_PROFILE,
  )

  const [step, setStep] = useState(1)
  const [skillInput, setSkillInput] = useState('')
  const [stepError, setStepError] = useState<string | null>(null)
  const [completed, setCompleted] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const preselectedCategory = searchParams.get('category')

    if (
      preselectedCategory &&
      LEARNING_CATEGORIES.includes(preselectedCategory)
    ) {
      setProfile((prev) => ({
        ...prev,
        category: preselectedCategory,
      }))
    }
  }, [searchParams, setProfile])

  const progressPercent = Math.round((step / TOTAL_STEPS) * 100)

  const validateCurrentStep = (): boolean => {
    setStepError(null)

    if (step === 1 && !profile.userType) {
      setStepError(
        'Please select the learner profile that best describes you.',
      )
      return false
    }

    if (step === 2 && !profile.learningGoal) {
      setStepError('Please select a primary learning goal.')
      return false
    }

    if (step === 3 && !profile.category) {
      setStepError('Please choose a learning category or domain.')
      return false
    }

    if (step === 4 && !profile.experienceLevel) {
      setStepError('Please choose your current experience level.')
      return false
    }

    if (step === 6 && !profile.dailyHours) {
      setStepError('Please select your daily study availability.')
      return false
    }

    if (step === 7 && !profile.durationDays) {
      setStepError('Please choose your preferred roadmap duration.')
      return false
    }

    return true
  }

  // Save onboarding answers and generate AI roadmap
  const handleNext = async () => {
    if (!validateCurrentStep()) return

    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1)
      return
    }

    setIsSaving(true)
    setStepError(null)

    try {
      // Get logged-in user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()

      if (authError) throw authError

      if (!user) {
        throw new Error(
          'Please login before generating your roadmap.',
        )
      }

      // Step 1: Save onboarding profile
      const { error: profileError } = await supabase
        .from('onboarding_profiles')
        .upsert(
          {
            user_id: user.id,
            user_type: profile.userType,
            learning_goal: profile.learningGoal,
            category: profile.category,
            experience_level: profile.experienceLevel,
            existing_skills: profile.existingSkills,
            daily_hours: profile.dailyHours,
            duration_days: profile.durationDays,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: 'user_id',
          },
        )

      if (profileError) {
        throw profileError
      }

      // Step 2: Call existing generate-roadmap Edge Function
      const {
        data: roadmapResult,
        error: roadmapError,
      } = await supabase.functions.invoke('generate-roadmap', {
        body: {},
      })

      if (roadmapError) {
        console.error('Roadmap function error:', roadmapError)
        console.error('Roadmap function response:', roadmapResult)

        throw new Error(
          roadmapResult?.error ||
            roadmapError.message ||
            'Unable to generate your roadmap.',
        )
      }

      if (!roadmapResult?.success || !roadmapResult?.roadmap) {
        throw new Error(
          roadmapResult?.error ||
            'Roadmap generation failed. Please try again.',
        )
      }

      // Step 3: Roadmap successfully generated and saved
      console.log(
        'Personalized roadmap generated:',
        roadmapResult.roadmap,
      )

      setCompleted(true)
    } catch (error) {
      console.error('Onboarding / Roadmap error:', error)

      setStepError(
        error instanceof Error
          ? error.message
          : 'Unable to generate your roadmap. Please try again.',
      )
    } finally {
      setIsSaving(false)
    }
  }

  const handlePrevious = () => {
    setStepError(null)

    if (completed) {
      setCompleted(false)
      return
    }

    if (step > 1) {
      setStep((prev) => prev - 1)
    }
  }

  const toggleSkill = (skill: string) => {
    setProfile((prev) => {
      const exists = prev.existingSkills.includes(skill)

      return {
        ...prev,
        existingSkills: exists
          ? prev.existingSkills.filter((item) => item !== skill)
          : [...prev.existingSkills, skill],
      }
    })
  }

  const handleAddCustomSkill = (event: FormEvent) => {
    event.preventDefault()

    const trimmed = skillInput.trim()

    if (!trimmed) return

    if (!profile.existingSkills.includes(trimmed)) {
      setProfile((prev) => ({
        ...prev,
        existingSkills: [...prev.existingSkills, trimmed],
      }))
    }

    setSkillInput('')
  }

  const currentStepMeta = STEP_META[step - 1]

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <header className="border-b border-[#E9E3FA] bg-white">
        <div className="mx-auto flex h-15 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Logo to="/" size="sm" />

          <Link
            to="/dashboard"
            className="text-xs font-semibold text-[#6D4AE6] hover:underline"
          >
            Skip to Dashboard Preview
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col justify-center bg-[#F7F5FF]/40 px-4 py-8 sm:px-6">
        <div className="mx-auto w-full max-w-2xl">
          {!completed ? (
            <div className="sp-surface p-5 sm:p-7">
              {/* Step Progress Header */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E3FA] bg-[#F7F5FF] px-2.5 py-0.5 text-[#6D4AE6]">
                    Step {step} of {TOTAL_STEPS}
                  </span>

                  <span className="text-[#817B91]">
                    {progressPercent}% complete
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
                  <div
                    className="sp-lavender-gradient h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="grid grid-cols-7 gap-1.5 pt-0.5">
                  {Array.from(
                    { length: TOTAL_STEPS },
                    (_, idx) => idx + 1,
                  ).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        if (num < step) {
                          setStepError(null)
                          setStep(num)
                        }
                      }}
                      disabled={num > step}
                      aria-label={`Go to step ${num}`}
                      className={cn(
                        'h-1.5 rounded-full transition-colors',
                        num <= step
                          ? 'bg-[#8B5CF6]'
                          : 'bg-[#E9E3FA]',
                        num < step &&
                          'cursor-pointer hover:bg-[#6D4AE6]',
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Step Title */}
              <div className="mt-5">
                <h1 className="text-lg font-bold text-[#29243A] sm:text-xl">
                  {currentStepMeta.title}
                </h1>

                <p className="mt-1 text-xs text-[#817B91] sm:text-sm">
                  {currentStepMeta.subtitle}
                </p>
              </div>

              {/* Step Content */}
              <div className="mt-5">
                {/* Step 1: Learner type */}
                {step === 1 && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {USER_TYPE_OPTIONS.map((option) => {
                      const selected =
                        profile.userType === option.value

                      const Icon =
                        option.value === 'professional'
                          ? Briefcase
                          : GraduationCap

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setStepError(null)
                            setProfile((prev) => ({
                              ...prev,
                              userType: option.value,
                            }))
                          }}
                          className={cn(
                            'flex flex-col rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                            selected
                              ? 'border-[#8B5CF6] bg-[#F7F5FF] ring-2 ring-[#8B5CF6]/15'
                              : 'border-[#E9E3FA] bg-white hover:border-[#D4C8F7]',
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={cn(
                                'inline-flex h-8 w-8 items-center justify-center rounded-lg border',
                                selected
                                  ? 'sp-lavender-gradient border-transparent text-white'
                                  : 'border-[#E9E3FA] bg-[#F7F5FF] text-[#8B5CF6]',
                              )}
                            >
                              <Icon className="h-4 w-4" />
                            </span>

                            {selected && (
                              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
                                <Check className="h-3 w-3" />
                              </span>
                            )}
                          </div>

                          <span className="mt-2.5 text-sm font-bold text-[#29243A]">
                            {option.title}
                          </span>

                          <p className="mt-1 text-xs leading-relaxed text-[#817B91]">
                            {option.description}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Step 2: Learning goal */}
                {step === 2 && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {LEARNING_GOAL_OPTIONS.map((option) => {
                      const selected =
                        profile.learningGoal === option.value

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setStepError(null)
                            setProfile((prev) => ({
                              ...prev,
                              learningGoal: option.value,
                            }))
                          }}
                          className={cn(
                            'flex flex-col rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                            selected
                              ? 'border-[#8B5CF6] bg-[#F7F5FF] ring-2 ring-[#8B5CF6]/15'
                              : 'border-[#E9E3FA] bg-white hover:border-[#D4C8F7]',
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#29243A]">
                              <Target className="h-4 w-4 text-[#8B5CF6]" />
                              {option.title}
                            </span>

                            {selected && (
                              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
                                <Check className="h-3 w-3" />
                              </span>
                            )}
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-[#817B91]">
                            {option.description}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Step 3: Category */}
                {step === 3 && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {LEARNING_CATEGORIES.map((category) => {
                      const selected =
                        profile.category === category

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => {
                            setStepError(null)
                            setProfile((prev) => ({
                              ...prev,
                              category,
                            }))
                          }}
                          className={cn(
                            'flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm font-semibold transition-all cursor-pointer',
                            selected
                              ? 'border-[#8B5CF6] bg-[#F7F5FF] text-[#6D4AE6] ring-2 ring-[#8B5CF6]/15'
                              : 'border-[#E9E3FA] bg-white text-[#29243A] hover:border-[#D4C8F7]',
                          )}
                        >
                          <span>{category}</span>

                          {selected && (
                            <Check className="h-4 w-4 text-[#8B5CF6]" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Step 4: Experience level */}
                {step === 4 && (
                  <div className="space-y-2.5">
                    {EXPERIENCE_LEVEL_OPTIONS.map((option) => {
                      const selected =
                        profile.experienceLevel === option.value

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setStepError(null)
                            setProfile((prev) => ({
                              ...prev,
                              experienceLevel: option.value,
                            }))
                          }}
                          className={cn(
                            'flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                            selected
                              ? 'border-[#8B5CF6] bg-[#F7F5FF] ring-2 ring-[#8B5CF6]/15'
                              : 'border-[#E9E3FA] bg-white hover:border-[#D4C8F7]',
                          )}
                        >
                          <div>
                            <p className="text-sm font-bold text-[#29243A]">
                              {option.title}
                            </p>

                            <p className="mt-0.5 text-xs text-[#817B91]">
                              {option.description}
                            </p>
                          </div>

                          {selected && (
                            <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Step 5: Existing skills */}
                {step === 5 && (
                  <div className="space-y-4">
                    <form
                      onSubmit={handleAddCustomSkill}
                      className="flex flex-col gap-2 sm:flex-row"
                    >
                      <input
                        type="text"
                        value={skillInput}
                        onChange={(e) =>
                          setSkillInput(e.target.value)
                        }
                        placeholder="Add a skill (e.g., PostgreSQL, Pandas, Figma)"
                        className="h-10 flex-1 rounded-lg border border-[#E9E3FA] bg-white px-3 text-sm text-[#29243A] placeholder:text-[#817B91]/70 focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/15"
                      />

                      <Button
                        type="submit"
                        variant="secondary"
                        size="md"
                      >
                        <Plus className="h-4 w-4" />
                        Add Skill
                      </Button>
                    </form>

                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#817B91]">
                        Selected skills ({profile.existingSkills.length})
                      </p>

                      {profile.existingSkills.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {profile.existingSkills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1 rounded-full border border-[#E9E3FA] bg-[#F7F5FF] px-2.5 py-0.5 text-xs font-semibold text-[#6D4AE6]"
                            >
                              {skill}

                              <button
                                type="button"
                                onClick={() => toggleSkill(skill)}
                                aria-label={`Remove ${skill}`}
                                className="rounded-full p-0.5 hover:bg-[#8B5CF6]/15 cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-[#817B91]">
                          No existing skills selected yet — ideal if you are
                          starting fresh.
                        </p>
                      )}
                    </div>

                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#817B91]">
                        Quick suggestions
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {SUGGESTED_SKILLS.map((skill) => {
                          const active =
                            profile.existingSkills.includes(skill)

                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => toggleSkill(skill)}
                              className={cn(
                                'rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                                active
                                  ? 'sp-lavender-gradient border-transparent text-white'
                                  : 'border-[#E9E3FA] bg-white text-[#29243A] hover:border-[#8B5CF6]',
                              )}
                            >
                              {active ? `✓ ${skill}` : `+ ${skill}`}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 6: Daily learning hours */}
                {step === 6 && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {DAILY_HOURS_OPTIONS.map((option) => {
                      const selected =
                        profile.dailyHours === option.hours

                      return (
                        <button
                          key={option.hours}
                          type="button"
                          onClick={() => {
                            setStepError(null)
                            setProfile((prev) => ({
                              ...prev,
                              dailyHours: option.hours,
                            }))
                          }}
                          className={cn(
                            'flex items-center justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                            selected
                              ? 'border-[#8B5CF6] bg-[#F7F5FF] ring-2 ring-[#8B5CF6]/15'
                              : 'border-[#E9E3FA] bg-white hover:border-[#D4C8F7]',
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                'flex h-9 w-9 items-center justify-center rounded-lg border',
                                selected
                                  ? 'sp-lavender-gradient border-transparent text-white'
                                  : 'border-[#E9E3FA] bg-[#F7F5FF] text-[#8B5CF6]',
                              )}
                            >
                              <Clock className="h-4 w-4" />
                            </span>

                            <div>
                              <p className="text-sm font-bold text-[#29243A]">
                                {option.label}
                              </p>

                              <p className="text-xs text-[#817B91]">
                                {option.note}
                              </p>
                            </div>
                          </div>

                          {selected && (
                            <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Step 7: Preferred duration */}
                {step === 7 && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {DURATION_OPTIONS.map((option) => {
                      const selected =
                        profile.durationDays === option.days

                      return (
                        <button
                          key={option.days}
                          type="button"
                          onClick={() => {
                            setStepError(null)
                            setProfile((prev) => ({
                              ...prev,
                              durationDays: option.days,
                            }))
                          }}
                          className={cn(
                            'flex flex-col rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                            selected
                              ? 'border-[#8B5CF6] bg-[#F7F5FF] ring-2 ring-[#8B5CF6]/15'
                              : 'border-[#E9E3FA] bg-white hover:border-[#D4C8F7]',
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#29243A]">
                              <Calendar className="h-4 w-4 text-[#8B5CF6]" />
                              {option.title}
                            </span>

                            {selected && (
                              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
                                <Check className="h-3 w-3" />
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-[#817B91]">
                            {option.subtitle}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Error Message */}
              {stepError && (
                <p className="mt-3 text-xs font-medium text-rose-600">
                  {stepError}
                </p>
              )}

              {/* Footer Controls */}
              <div className="mt-6 flex items-center justify-between border-t border-[#E9E3FA] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handlePrevious}
                  disabled={step === 1 || isSaving}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>

                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleNext}
                  disabled={isSaving}
                >
                  {step === TOTAL_STEPS ? (
                    <>
                      <Sparkles className="h-4 w-4" />
                      {isSaving
                        ? 'Generating...'
                        : 'Generate Roadmap'}
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          ) : (
            /* Success Screen */
            <div className="sp-surface p-6 sm:p-7">
              <Badge tone="success">
                Roadmap Generated Successfully
              </Badge>

              <h1 className="mt-3 text-xl font-bold text-[#29243A] sm:text-2xl">
                Your personalized learning roadmap is ready!
              </h1>

              <p className="mt-1.5 text-xs leading-relaxed text-[#817B91] sm:text-sm">
                Your onboarding preferences have been saved and Gemini AI
                has generated your personalized roadmap. Your learning
                journey is ready to begin.
              </p>

              <div className="mt-5 grid gap-3 rounded-xl border border-[#E9E3FA] bg-[#F7F5FF]/70 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] text-[#817B91]">
                    Learner Type
                  </p>

                  <p className="mt-0.5 text-sm font-bold capitalize text-[#29243A]">
                    {profile.userType}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#817B91]">
                    Domain / Category
                  </p>

                  <p className="mt-0.5 text-sm font-bold text-[#29243A]">
                    {profile.category}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#817B91]">
                    Current Skill Level
                  </p>

                  <p className="mt-0.5 text-sm font-bold capitalize text-[#29243A]">
                    {profile.experienceLevel}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#817B91]">
                    Schedule &amp; Horizon
                  </p>

                  <p className="mt-0.5 text-sm font-bold text-[#29243A]">
                    {profile.dailyHours} hr/day · {profile.durationDays} days
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E3FA] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handlePrevious}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Edit Answers
                </Button>

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => navigate('/dashboard/roadmaps')}
                  >
                    View Roadmap Explorer
                  </Button>

                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => navigate('/dashboard')}
                  >
                    <Sparkles className="h-4 w-4" />
                    Go to Dashboard
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
