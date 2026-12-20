import type {
  ExperienceLevel,
  LearningDuration,
  LearningGoalType,
  OnboardingProfile,
  UserType,
} from '../types'

export const USER_TYPE_OPTIONS: Array<{
  value: UserType
  title: string
  description: string
}> = [
  {
    value: 'student',
    title: 'Student',
    description:
      'Balancing coursework while building practical, job-ready technical or creative skills.',
  },
  {
    value: 'graduate',
    title: 'Graduate',
    description:
      'Bridging academic foundations to real-world portfolio projects and first-role interviews.',
  },
  {
    value: 'professional',
    title: 'Working Professional',
    description:
      'Upskilling intentionally around a busy workweek to grow or pivot into a new domain.',
  },
]

export const LEARNING_GOAL_OPTIONS: Array<{
  value: LearningGoalType
  title: string
  description: string
}> = [
  {
    value: 'new_skill',
    title: 'Learn a new skill',
    description:
      'Start from structured fundamentals and build confidence through hands-on milestones.',
  },
  {
    value: 'career_prep',
    title: 'Prepare for a career',
    description:
      'Align your study roadmap with portfolio projects and role-specific interview readiness.',
  },
  {
    value: 'improve_skills',
    title: 'Improve existing skills',
    description:
      'Close knowledge gaps, strengthen architecture habits, and move past the intermediate plateau.',
  },
  {
    value: 'career_transition',
    title: 'Career transition',
    description:
      'Translate your transferable strengths into a guided plan for entering a new field.',
  },
]

export const LEARNING_CATEGORIES = [
  'Web Development',
  'Python Programming',
  'Data Analytics',
  'UI/UX Design',
  'Artificial Intelligence',
  'Cloud Computing',
  'Product Management',
  'Cybersecurity Fundamentals',
]

export const EXPERIENCE_LEVEL_OPTIONS: Array<{
  value: ExperienceLevel
  title: string
  description: string
}> = [
  {
    value: 'beginner',
    title: 'Beginner',
    description:
      'New to this area or only explored introductory tutorials so far.',
  },
  {
    value: 'intermediate',
    title: 'Intermediate',
    description:
      'Built a few small projects or worked with core concepts, ready for structured depth.',
  },
  {
    value: 'advanced',
    title: 'Advanced',
    description:
      'Strong practical foundation; looking to specialize, optimize, or master system-level topics.',
  },
]

export const SUGGESTED_SKILLS = [
  'HTML & CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Python',
  'SQL',
  'Git & GitHub',
  'Figma',
  'Statistics',
  'Docker',
  'REST APIs',
  'Problem Solving',
]

export const DAILY_HOURS_OPTIONS = [
  { hours: 0.5, label: '30 mins / day', note: 'Light & steady' },
  { hours: 1, label: '1 hour / day', note: 'Recommended pace' },
  { hours: 2, label: '2 hours / day', note: 'Focused growth' },
  { hours: 3, label: '3+ hours / day', note: 'Intensive sprint' },
]

export const DURATION_OPTIONS: Array<{
  days: LearningDuration
  title: string
  subtitle: string
}> = [
  {
    days: 30,
    title: '30 Days',
    subtitle: 'Focused sprint to master a core skill or ship a milestone project.',
  },
  {
    days: 60,
    title: '60 Days',
    subtitle: 'Balanced depth across fundamentals, applied practice, and portfolio work.',
  },
  {
    days: 90,
    title: '90 Days',
    subtitle: 'Comprehensive transformation plan for career readiness or role transition.',
  },
]

export const INITIAL_ONBOARDING_PROFILE: OnboardingProfile = {
  userType: 'student',
  learningGoal: 'career_prep',
  category: 'Web Development',
  experienceLevel: 'intermediate',
  existingSkills: ['HTML & CSS', 'JavaScript', 'Git & GitHub'],
  dailyHours: 1,
  durationDays: 60,
}
