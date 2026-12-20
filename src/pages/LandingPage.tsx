import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Gauge,
  Map,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Badge } from '../components/Badge'
import { AnchorButton, ButtonLink } from '../components/Button'
import { FeatureCard } from '../components/FeatureCard'
import {
  HOW_IT_WORKS_STEPS,
  LANDING_FEATURES,
  PLATFORM_BENEFITS,
  POPULAR_LEARNING_PATHS,
  TRUST_INDICATORS,
} from '../data/landingData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { MarketingLayout } from '../layouts/MarketingLayout'
import { cn } from '../utils/cn'

const HOW_ICON_MAP = {
  target: Target,
  gauge: Gauge,
  map: Map,
  barChart: BarChart3,
}

const BENTO_SPAN_CLASSES = [
  'md:col-span-2 lg:col-span-7',
  'md:col-span-1 lg:col-span-5',
  'md:col-span-1 lg:col-span-4',
  'md:col-span-1 lg:col-span-4',
  'md:col-span-1 lg:col-span-4',
]

export function LandingPage() {
  useDocumentTitle('SkillPilot AI — Your AI-Powered Learning Journey Starts Here')

  return (
    <MarketingLayout>
      {/* Hero Section with Subtle Technology & Learning Background Image */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-[#E9E3FA] bg-white pt-10 pb-14 sm:pt-14 sm:pb-18"
      >
        <img
          src="/images/hero-learning-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/45"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-5 lg:col-span-6">
              <Badge tone="lavender" className="px-3 py-0.5">
                <Sparkles className="h-3 w-3" />
                Your Goals. Your Roadmap. Your Growth.
              </Badge>

              <h1 className="text-3xl font-extrabold leading-[1.15] text-[#29243A] sm:text-4xl lg:text-[2.5rem]">
                Your AI-Powered Learning Journey Starts Here.
              </h1>

              <p className="max-w-lg text-sm leading-relaxed text-[#817B91] sm:text-base">
                SkillPilot AI transforms broad career ambitions into clear,
                personalized 30, 60, or 90-day learning roadmaps—complete with
                daily tasks, milestone tracking, and structured resources.
              </p>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
                <ButtonLink to="/onboarding" variant="primary" size="lg">
                  Create My Roadmap
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <AnchorButton href="#features" variant="outline" size="lg">
                  Explore Features
                </AnchorButton>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[#817B91]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22A06B]" />
                  Personalized to your skill level
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22A06B]" />
                  Built for students &amp; working professionals
                </span>
              </div>
            </div>

            {/* Compact Learning Dashboard Preview Card */}
            <div className="lg:col-span-6">
              <div className="sp-surface mx-auto max-w-lg overflow-hidden bg-white/95 p-4 backdrop-blur-sm sm:p-5">
                <div className="flex items-center justify-between border-b border-[#E9E3FA] pb-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                      Active Learning Roadmap
                    </p>
                    <h2 className="mt-0.5 text-sm font-bold text-[#29243A] sm:text-base">
                      Modern React &amp; TypeScript Track
                    </h2>
                  </div>
                  <Badge tone="success">64% Complete</Badge>
                </div>

                <div className="mt-3">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
                    <div className="sp-lavender-gradient h-full w-[64%] rounded-full" />
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/70 p-2.5">
                    <p className="text-[11px] font-medium text-[#817B91]">
                      Current Streak
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#29243A]">
                      <Flame className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      12 Days
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/70 p-2.5">
                    <p className="text-[11px] font-medium text-[#817B91]">
                      Daily Focus
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#29243A]">
                      <Clock className="h-3.5 w-3.5 text-[#6D4AE6]" />
                      60 min
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/70 p-2.5">
                    <p className="text-[11px] font-medium text-[#817B91]">
                      Timeline
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#29243A]">
                      Day 34 / 60
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#29243A]">Today&apos;s Checklist</span>
                    <span className="text-[#6D4AE6]">3 tasks · 85 min</span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/50 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#22A06B]" />
                      <span className="text-xs font-medium text-[#817B91] line-through">
                        Accessible modal keyboard patterns
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#22A06B]">
                      Done
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-[#E9E3FA] bg-white px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#8B5CF6]" />
                      <span className="text-xs font-medium text-[#29243A]">
                        Typed composable dashboard cards
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-[#817B91]">
                      45 min
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-[#E9E3FA] pt-3">
                  <span className="text-[11px] text-[#817B91]">
                    Sample learner workspace
                  </span>
                  <ButtonLink to="/dashboard" variant="secondary" size="sm">
                    Open Dashboard Preview
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Trust Indicators Strip */}
          <div className="mt-10 grid gap-3 rounded-xl border border-[#E9E3FA] bg-white/95 p-3.5 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_INDICATORS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 rounded-lg bg-[#F7F5FF]/65 px-3 py-2.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#8B5CF6] border border-[#E9E3FA]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#817B91]">
                    {item.label}
                  </p>
                  <p className="text-xs font-bold text-[#29243A] sm:text-sm">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento-Grid Features Section on Pure White */}
      <section id="features" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="lavender">Platform Capabilities</Badge>
            <h2 className="mt-2.5 text-2xl font-bold text-[#29243A] sm:text-3xl">
              Everything you need to learn systematically
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#817B91] sm:text-base">
              Built to replace scattered bookmarks and vague study plans with
              structured daily execution.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            {LANDING_FEATURES.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                className={cn(BENTO_SPAN_CLASSES[index] ?? 'lg:col-span-4')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section (Selected Light Lavender Section) */}
      <section
        id="how-it-works"
        className="border-y border-[#E9E3FA] bg-[#F7F5FF] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="lavender" className="bg-white">
              How It Works
            </Badge>
            <h2 className="mt-2.5 text-2xl font-bold text-[#29243A] sm:text-3xl">
              From career goal to daily habit in four steps
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#817B91] sm:text-base">
              Share your target domain, current skills, and daily availability—then
              follow a clear step-by-step roadmap built around your schedule.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = HOW_ICON_MAP[item.icon]
              return (
                <div
                  key={item.step}
                  className="sp-surface sp-surface-hover flex flex-col p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E9E3FA] bg-[#F7F5FF] text-[#8B5CF6]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className="rounded-full bg-[#F7F5FF] px-2.5 py-0.5 text-[11px] font-bold text-[#6D4AE6]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold text-[#29243A] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#817B91]">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Learning Paths on Pure White */}
      <section id="paths" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge tone="lavender">Curated Tracks</Badge>
              <h2 className="mt-2.5 text-2xl font-bold text-[#29243A] sm:text-3xl">
                Popular Learning Paths
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-[#817B91]">
                Start with a proven track and customize its depth, timeframe,
                and daily study hours during guided onboarding.
              </p>
            </div>
            <ButtonLink to="/onboarding" variant="outline" size="md">
              Customize Your Path
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {POPULAR_LEARNING_PATHS.map((path) => (
              <article
                key={path.id}
                className="sp-surface sp-surface-hover flex h-full flex-col p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="lavender">{path.category}</Badge>
                  <span className="text-[11px] font-semibold text-[#6D4AE6]">
                    {path.duration}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#29243A]">
                  {path.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#817B91] sm:text-sm">
                  {path.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {path.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#E9E3FA] bg-[#F7F5FF]/70 px-2 py-0.5 text-[11px] font-medium text-[#29243A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E9E3FA] pt-3 text-[11px] text-[#817B91]">
                  <span>
                    {path.modulesCount} modules · {path.level}
                  </span>
                  <ButtonLink
                    to={`/onboarding?category=${encodeURIComponent(path.title)}`}
                    variant="ghost"
                    size="sm"
                    className="px-2 text-[#6D4AE6]"
                  >
                    Start
                    <ArrowRight className="h-3 w-3" />
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About & Platform Benefits (Selected Light Lavender Section) */}
      <section
        id="about"
        className="border-t border-[#E9E3FA] bg-[#F7F5FF] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-5">
              <Badge tone="lavender" className="bg-white">
                About SkillPilot AI
              </Badge>
              <h2 className="text-2xl font-bold text-[#29243A] sm:text-3xl">
                Designed for steady progress—never tutorial overwhelm
              </h2>
              <p className="text-sm leading-relaxed text-[#817B91]">
                Most learners do not quit because of a lack of motivation; they
                stall because they do not know what to study next or how much
                fits into a real week. SkillPilot AI organizes your learning into
                clear weekly milestones and manageable daily blocks.
              </p>
              <div className="pt-1">
                <ButtonLink to="/dashboard/roadmaps" variant="secondary" size="md" className="bg-white">
                  Explore Sample Roadmap
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
              {PLATFORM_BENEFITS.map((benefit) => (
                <div
                  key={benefit.id}
                  className="sp-surface p-4"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8B5CF6]">
                    {benefit.audience}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[#29243A] sm:text-base">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#817B91] sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Final CTA Section on White */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="sp-lavender-gradient relative overflow-hidden rounded-xl p-6 text-white shadow-sm sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-white/15 blur-2xl"
            />
            <div className="relative z-10 mx-auto max-w-xl text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
                <Compass className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                Ready to build your personalized learning roadmap?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#F7F5FF]/90 sm:text-sm">
                Complete the guided 7-step onboarding flow to tailor your goal
                and pace, or jump straight into the interactive dashboard
                preview.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
                <ButtonLink
                  to="/onboarding"
                  variant="outline"
                  size="lg"
                  className="border-transparent bg-white text-[#6D4AE6] hover:bg-[#F7F5FF]"
                >
                  Create My Roadmap
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  to="/dashboard"
                  variant="ghost"
                  size="lg"
                  className="border border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  Preview Dashboard
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
