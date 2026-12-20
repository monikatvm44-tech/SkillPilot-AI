
import {
  Activity,
  ArrowRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Map,
  Plus,
  Sparkles,
  Target,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { Badge } from '../../components/Badge'
import { ButtonLink } from '../../components/Button'
import { ProgressCard } from '../../components/ProgressCard'
import { StatCard } from '../../components/StatCard'
import { TaskCard } from '../../components/TaskCard'

import { WEEKLY_ACTIVITY_DATA } from '../../data/dashboardData'
import { INITIAL_ONBOARDING_PROFILE } from '../../data/onboardingData'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { supabase } from '../../supabase'

import type { LearningTask, OnboardingProfile } from '../../types'

type RoadmapTask = {
  id: string
  title: string
  type: string
  completed: boolean
  durationMinutes: number
}

type RoadmapModule = {
  id: string
  title: string
  description: string
  status: string
  dayRange?: string
  weekLabel?: string
  estimatedHours?: number
  tasks: RoadmapTask[]
}

type RoadmapContent = {
  goal?: string
  level?: string
  category?: string
  progress?: number
  currentDay?: number
  totalTasks?: number
  completedTasks?: number
  durationDays?: number
  modules?: RoadmapModule[]
}

type RoadmapRecord = {
  id: string
  title: string
  description: string | null
  target_role: string | null
  content: RoadmapContent
  created_at: string
}

type TaskRow = {
  id: string
  roadmap_id: string
  user_id: string
  title: string
  description: string | null
  is_completed: boolean
  due_date: string | null
  created_at: string
  updated_at: string
}

function getDueLabel(task: TaskRow) {
  if (task.is_completed) return 'Completed'
  if (!task.due_date) return 'No due date'

  const today = new Date().toISOString().slice(0, 10)

  return task.due_date === today ? 'Due today' : task.due_date
}

export function DashboardOverviewPage() {
  useDocumentTitle('Overview — SkillPilot AI')

  const [userName, setUserName] = useState('')
  const [userGoal, setUserGoal] = useState('')

  const [roadmaps, setRoadmaps] = useState<RoadmapRecord[]>([])
  const [tasks, setTasks] = useState<LearningTask[]>([])

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [onboarding] = useLocalStorage<OnboardingProfile>(
    'skillpilot_onboarding_profile',
    INITIAL_ONBOARDING_PROFILE,
  )

  // Fetch profile, roadmaps and tasks from Supabase
  useEffect(() => {
    let isMounted = true

    async function loadDashboard() {
      setLoading(true)
      setLoadError('')

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser()

        if (authError) throw authError

        if (!user) {
          throw new Error('Please login to view your dashboard.')
        }

        // Fetch profile
        const { data: profile, error: profileError } =
          await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .maybeSingle()

        if (profileError) throw profileError

        // Fetch roadmaps
        const { data: roadmapData, error: roadmapError } =
          await supabase
            .from('roadmaps')
            .select(
              'id, title, description, target_role, content, created_at',
            )
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })

        if (roadmapError) throw roadmapError

        const formattedRoadmaps: RoadmapRecord[] =
          (roadmapData || []).map((item) => ({
            ...item,
            content:
              typeof item.content === 'string'
                ? JSON.parse(item.content)
                : item.content || {},
          }))

        // Fetch custom tasks from tasks table
        const { data: taskData, error: taskError } =
          await supabase
            .from('tasks')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })

        if (taskError) throw taskError

        if (!isMounted) return

        setUserName(
          profile?.full_name ||
          user.user_metadata?.full_name ||
          user.email?.split('@')[0] ||
          'there',
        )

        setUserGoal(
          user.user_metadata?.current_goal ||
          formattedRoadmaps[0]?.target_role ||
          '',
        )

        setRoadmaps(formattedRoadmaps)

        // Convert Supabase task rows into LearningTask format
        const formattedTasks: LearningTask[] =
          ((taskData || []) as TaskRow[]).map((task) => {
            const linkedRoadmap = formattedRoadmaps.find(
              (roadmap) => roadmap.id === task.roadmap_id,
            )

            return {
              id: task.id,
              title: task.title,
              roadmapTitle: linkedRoadmap?.title || 'Personal Study',
              durationMinutes: 30,
              category: 'Personal Study',
              type: 'Practice',
              completed: task.is_completed,
              dueLabel: getDueLabel(task),
            }
          })

        setTasks(formattedTasks)
      } catch (error) {
        console.error('Dashboard loading error:', error)

        if (isMounted) {
          setLoadError(
            error instanceof Error
              ? error.message
              : 'Unable to load dashboard data.',
          )
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadDashboard()

    return () => {
      isMounted = false
    }
  }, [])

  // Calculate roadmap statistics
  const stats = useMemo(() => {
    const totalRoadmaps = roadmaps.length

    const allModules = roadmaps.flatMap(
      (roadmap) => roadmap.content?.modules || [],
    )

    const allTasks = allModules.flatMap(
      (module) => module.tasks || [],
    )

    const completedTasks = allTasks.filter(
      (task) => task.completed,
    ).length

    const totalTasks = allTasks.length

    const completedRoadmaps = roadmaps.filter((roadmap) => {
      const modules = roadmap.content?.modules || []
      const roadmapTasks = modules.flatMap(
        (module) => module.tasks || [],
      )

      return (
        roadmapTasks.length > 0 &&
        roadmapTasks.every((task) => task.completed)
      )
    }).length

    const activeRoadmaps = totalRoadmaps - completedRoadmaps

    const overallProgress =
      totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0

    return {
      totalRoadmaps,
      activeRoadmaps,
      completedRoadmaps,
      completedTasks,
      totalTasks,
      overallProgress,
    }
  }, [roadmaps])

  const activeRoadmap = useMemo(() => {
    return (
      roadmaps.find((roadmap) => {
        const modules = roadmap.content?.modules || []
        const allTasks = modules.flatMap(
          (module) => module.tasks || [],
        )

        return !(
          allTasks.length > 0 &&
          allTasks.every((task) => task.completed)
        )
      }) ||
      roadmaps[0] ||
      null
    )
  }, [roadmaps])

  const activeProgress =
    activeRoadmap?.content?.progress ??
    (activeRoadmap?.content?.totalTasks
      ? Math.round(
          ((activeRoadmap.content.completedTasks || 0) /
            activeRoadmap.content.totalTasks) *
            100,
        )
      : 0)

  // Daily task statistics from Supabase
  const completedTodayCount = tasks.filter(
    (task) => task.completed,
  ).length

  const todayPercent = tasks.length
    ? Math.round((completedTodayCount / tasks.length) * 100)
    : 0

  // Update task completion in Supabase
  const handleToggleTask = async (taskId: string) => {
    const selectedTask = tasks.find(
      (task) => task.id === taskId,
    )

    if (!selectedTask) return

    const newCompletedStatus = !selectedTask.completed

    const { error } = await supabase
      .from('tasks')
      .update({
        is_completed: newCompletedStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', taskId)

    if (error) {
      console.error('Dashboard task update error:', error)
      alert('Unable to update task. Please try again.')
      return
    }

    setTasks((previous) =>
      previous.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: newCompletedStatus,
              dueLabel: newCompletedStatus
                ? 'Completed'
                : 'Due today',
            }
          : task,
      ),
    )
  }

  const milestones = useMemo(() => {
    return roadmaps
      .flatMap((roadmap) =>
        (roadmap.content?.modules || []).map((module) => ({
          id: `${roadmap.id}-${module.id}`,
          title: module.title,
          roadmapTitle: roadmap.title,
          dueLabel:
            module.status === 'completed'
              ? 'Completed'
              : module.status === 'in-progress'
                ? 'In Progress'
                : module.dayRange || 'Upcoming',
          status: module.status,
        })),
      )
      .slice(0, 5)
  }, [roadmaps])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#E9E3FA] border-t-[#8064E9]" />
          <p className="mt-4 text-sm text-[#817B91]">
            Loading your dashboard...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Welcome Banner */}
      <section className="sp-surface bg-gradient-to-r from-white via-white to-[#F7F5FF]/80 p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="lavender">
                <Sparkles className="h-3 w-3" />
                Active Focus:{' '}
                {activeRoadmap?.content?.category ||
                  onboarding.category ||
                  'Learning'}
              </Badge>

              <span className="text-xs font-medium text-[#817B91]">
                {activeRoadmap?.content?.durationDays ||
                  onboarding.durationDays ||
                  60}
                -day roadmap horizon
              </span>
            </div>

            <h2 className="text-xl font-bold text-[#29243A] sm:text-2xl">
              Welcome back,{' '}
              {userName ? userName.split(' ')[0] : 'there'}
            </h2>

            <p className="flex items-center gap-1.5 text-xs text-[#817B91] sm:text-sm">
              <Target className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
              <span>
                Goal:{' '}
                <strong className="font-semibold text-[#29243A]">
                  {userGoal ||
                    activeRoadmap?.target_role ||
                    'Explore your learning goals'}
                </strong>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <ButtonLink
              to="/dashboard/roadmaps"
              variant="outline"
              size="sm"
            >
              <Map className="h-3.5 w-3.5" />
              Open Roadmap
            </ButtonLink>

            <ButtonLink
              to="/dashboard/assistant"
              variant="secondary"
              size="sm"
            >
              <Bot className="h-3.5 w-3.5" />
              AI Assistant
            </ButtonLink>

            <ButtonLink
              to="/onboarding"
              variant="primary"
              size="sm"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Roadmap
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Error Message */}
      {loadError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {loadError}
        </div>
      )}

      {/* Statistics Cards */}
      <section className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Roadmaps"
          value={`${stats.activeRoadmaps}`}
          helper={`${stats.totalRoadmaps} total roadmaps created`}
          accent="lavender"
          badge="In Progress"
          icon={<Layers className="h-4 w-4" />}
        />

        <StatCard
          label="Completed Tasks"
          value={`${stats.completedTasks} / ${stats.totalTasks}`}
          helper={`${stats.overallProgress}% overall completion`}
          accent="mint"
          badge={
            stats.completedTasks === stats.totalTasks &&
            stats.totalTasks > 0
              ? 'All Done'
              : 'Learning'
          }
          icon={<CheckCircle2 className="h-4 w-4" />}
        />

        <StatCard
          label="Learning Hours"
          value="—"
          helper="Study time tracking coming soon"
          accent="mint"
          icon={<Clock className="h-4 w-4" />}
        />

        <StatCard
          label="Completed Roadmaps"
          value={`${stats.completedRoadmaps}`}
          helper={`${stats.totalRoadmaps} total learning paths`}
          accent="lavender"
          badge="Progress"
          icon={<Flame className="h-4 w-4" />}
        />
      </section>

      {/* Roadmap Progress and Quick Actions */}
      <section className="grid gap-4 lg:grid-cols-12">
        {activeRoadmap ? (
          <ProgressCard
            className="lg:col-span-8"
            title="Current Roadmap Progress"
            subtitle={`${activeRoadmap.title} · Day ${
              activeRoadmap.content.currentDay || 1
            } of ${activeRoadmap.content.durationDays || 60}`}
            percentage={activeProgress}
            completedLabel={`${
              activeRoadmap.content.completedTasks ?? 0
            } of ${
              activeRoadmap.content.totalTasks ?? 0
            } tasks completed`}
            targetLabel="Keep learning and complete your next task"
          />
        ) : (
          <div className="sp-surface flex flex-col justify-center p-5 lg:col-span-8">
            <h3 className="font-bold text-[#29243A]">
              No roadmap created yet
            </h3>
            <p className="mt-2 text-sm text-[#817B91]">
              Create your first AI learning roadmap to start tracking your progress.
            </p>
            <div className="mt-4">
              <ButtonLink
                to="/onboarding"
                variant="primary"
                size="sm"
              >
                <Plus className="h-4 w-4" />
                Create Roadmap
              </ButtonLink>
            </div>
          </div>
        )}

        <div className="sp-surface flex flex-col justify-between p-4 sm:p-5 lg:col-span-4">
          <div>
            <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
              Quick Actions
            </h3>
            <p className="mt-0.5 text-xs text-[#817B91]">
              Jump straight to your next study workflow
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              to="/dashboard/roadmaps"
              className="flex flex-col rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/65 p-2.5 text-xs font-semibold text-[#29243A] transition-colors hover:border-[#8B5CF6]"
            >
              <Map className="mb-1 h-4 w-4 text-[#8B5CF6]" />
              Roadmap View
            </Link>

            <Link
              to="/dashboard/tasks"
              className="flex flex-col rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/65 p-2.5 text-xs font-semibold text-[#29243A] transition-colors hover:border-[#8B5CF6]"
            >
              <CheckCircle2 className="mb-1 h-4 w-4 text-[#22A06B]" />
              Daily Tasks
            </Link>

            <Link
              to="/dashboard/progress"
              className="flex flex-col rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/65 p-2.5 text-xs font-semibold text-[#29243A] transition-colors hover:border-[#8B5CF6]"
            >
              <Activity className="mb-1 h-4 w-4 text-[#8B5CF6]" />
              Analytics
            </Link>

            <Link
              to="/dashboard/assistant"
              className="flex flex-col rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/65 p-2.5 text-xs font-semibold text-[#29243A] transition-colors hover:border-[#8B5CF6]"
            >
              <Bot className="mb-1 h-4 w-4 text-[#6D4AE6]" />
              Study Coach
            </Link>
          </div>
        </div>
      </section>

      {/* Weekly Chart and Daily Tasks */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="sp-surface min-w-0 p-4 sm:p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
                Weekly Learning Progress
              </h3>
              <p className="mt-0.5 text-xs text-[#817B91]">
                Sample weekly activity
              </p>
            </div>

            <Link
              to="/dashboard/progress"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D4AE6] hover:underline"
            >
              Full Analytics
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={WEEKLY_ACTIVITY_DATA}
                margin={{
                  top: 8,
                  right: 8,
                  left: -20,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9E3FA"
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#817B91', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#817B91', fontSize: 12 }}
                  unit="m"
                />
                <Tooltip cursor={{ fill: '#F7F5FF' }} />
                <Bar
                  dataKey="minutes"
                  name="Minutes studied"
                  fill="#8B5CF6"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Actual Supabase Tasks */}
        <div className="sp-surface min-w-0 p-4 sm:p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
                Daily Learning Tasks
              </h3>

              <p className="mt-0.5 text-xs text-[#817B91]">
                {completedTodayCount} of {tasks.length} complete · {todayPercent}% completed
              </p>
            </div>

            <Link
              to="/dashboard/tasks"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D4AE6] hover:underline"
            >
              Manage
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
            <div
              className="sp-lavender-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${todayPercent}%` }}
            />
          </div>

          <div className="mt-3.5 space-y-2.5">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  showRoadmap={false}
                  onToggle={handleToggleTask}
                />
              ))
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-[#8B5CF6]" />
                <p className="mt-2 text-sm text-[#817B91]">
                  No tasks yet. Add your first task!
                </p>
                <Link
                  to="/dashboard/tasks"
                  className="mt-2 inline-block text-xs font-semibold text-[#6D4AE6] hover:underline"
                >
                  Go to Tasks
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Upcoming Milestones and Recent Roadmaps */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="sp-surface min-w-0 p-4 sm:p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
                Upcoming Milestones
              </h3>
              <p className="mt-0.5 text-xs text-[#817B91]">
                Modules from your actual roadmaps
              </p>
            </div>

            <Link
              to="/dashboard/roadmaps"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D4AE6] hover:underline"
            >
              View Timeline
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {milestones.length > 0 ? (
              milestones.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-[#E9E3FA] bg-[#F7F5FF]/55 p-3 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E9E3FA] bg-white text-[#8B5CF6]">
                      <CalendarClock className="h-3.5 w-3.5" />
                    </span>

                    <div>
                      <p className="text-xs font-semibold text-[#29243A] sm:text-sm">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#817B91]">
                        {item.roadmapTitle}
                      </p>
                    </div>
                  </div>

                  <Badge
                    tone={
                      item.status === 'in-progress'
                        ? 'lavender'
                        : 'neutral'
                    }
                  >
                    {item.dueLabel}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-[#817B91]">
                No milestones available yet.
              </p>
            )}
          </div>
        </div>

        <div className="sp-surface min-w-0 p-4 sm:p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#29243A] sm:text-base">
                Recent Roadmaps
              </h3>
              <p className="mt-0.5 text-xs text-[#817B91]">
                Your recently generated learning paths
              </p>
            </div>

            <Link
              to="/dashboard/roadmaps"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D4AE6] hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {roadmaps.slice(0, 5).map((roadmap) => (
              <div
                key={roadmap.id}
                className="flex items-start gap-2.5 rounded-lg border border-[#E9E3FA] bg-white p-3"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F7F5FF] text-[#8B5CF6]">
                  <Layers className="h-3.5 w-3.5" />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#29243A] sm:text-sm">
                    {roadmap.title}
                  </p>

                  <p className="mt-1 text-[11px] text-[#817B91]">
                    {roadmap.target_role ||
                      roadmap.content?.category ||
                      'Learning Roadmap'}
                  </p>

                  <p className="mt-1 text-[11px] text-[#817B91]">
                    {new Date(
                      roadmap.created_at,
                    ).toLocaleDateString()}
                  </p>
                </div>

                <span className="text-xs font-semibold text-[#6D4AE6]">
                  {roadmap.content?.progress ?? 0}%
                </span>
              </div>
            ))}

            {roadmaps.length === 0 && (
              <div className="py-8 text-center">
                <Map className="mx-auto text-[#8B5CF6]" size={25} />
                <p className="mt-3 text-sm text-[#817B91]">
                  No roadmaps created yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
