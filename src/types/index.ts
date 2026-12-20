export type UserType = 'student' | 'graduate' | 'professional'

export type LearningGoalType =
  | 'new_skill'
  | 'career_prep'
  | 'improve_skills'
  | 'career_transition'

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced'

export type LearningDuration = 30 | 60 | 90

export interface OnboardingProfile {
  userType: UserType | ''
  learningGoal: LearningGoalType | ''
  category: string
  experienceLevel: ExperienceLevel | ''
  existingSkills: string[]
  dailyHours: number
  durationDays: LearningDuration | null
}

export interface FeatureItem {
  id: string
  title: string
  description: string
  tag: string
  icon: 'sparkles' | 'checkSquare' | 'trendingUp' | 'compass' | 'layers'
  bentoSpan?: 'wide' | 'normal'
  highlightMetric?: string
}

export interface HowItWorksStep {
  step: string
  title: string
  description: string
  icon: 'target' | 'gauge' | 'map' | 'barChart'
}

export interface LearningPathItem {
  id: string
  title: string
  category: string
  description: string
  duration: string
  modulesCount: number
  level: string
  skills: string[]
  learners: string
}

export interface BenefitItem {
  id: string
  title: string
  description: string
  audience: string
}

export interface RoadmapResource {
  id: string
  title: string
  type: 'Guide' | 'Lab' | 'Docs' | 'Project'
  duration: string
}

export interface ModuleTaskItem {
  id: string
  title: string
  durationMinutes: number
  type: 'Reading' | 'Practice' | 'Project' | 'Quiz'
  completed: boolean
}

export interface RoadmapModule {
  id: string
  weekLabel: string
  dayRange: string
  title: string
  description: string
  status: 'completed' | 'in_progress' | 'upcoming'
  completedTopics: number
  totalTopics: number
  estimatedHours: number
  tasks: ModuleTaskItem[]
  resources: RoadmapResource[]
}

export interface Roadmap {
  id: string
  title: string
  category: string
  goal: string
  level: string
  progress: number
  completedTasks: number
  totalTasks: number
  durationDays: number
  currentDay: number
  status: 'active' | 'planned' | 'completed'
  modules: RoadmapModule[]
}

export interface LearningTask {
  id: string
  title: string
  roadmapTitle: string
  durationMinutes: number
  category: string
  type: 'Reading' | 'Practice' | 'Project' | 'Quiz'
  completed: boolean
  dueLabel: string
}

export interface WeeklyActivityPoint {
  day: string
  minutes: number
  target: number
  tasksCompleted: number
}

export interface SkillBreakdownItem {
  skill: string
  progress: number
  hoursSpent: number
}

export interface UpcomingMilestone {
  id: string
  title: string
  roadmapTitle: string
  dueLabel: string
  estimatedTime: string
  status: 'in_progress' | 'upcoming'
}

export interface RecentActivityItem {
  id: string
  action: string
  detail: string
  timestamp: string
  kind: 'completed' | 'milestone' | 'roadmap'
}

export interface AssistantMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
  timestamp: string
}

export interface SampleUserProfile {
  fullName: string
  email: string
  roleLabel: string
  currentGoal: string
  streakDays: number
  weeklyTargetHours: number
  totalHoursLogged: number
  joinedDate: string
}

export interface AppearancePreferences {
  accentMode: 'emerald' | 'mint'
  density: 'comfortable' | 'compact'
  showStreakBanner: boolean
}

export interface LoginFormValues {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterFormValues {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>
