
import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  CheckCircle2,
  Clock,
  Flame,
  TrendingUp,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { StatCard } from '../../components/StatCard'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { supabase } from '../../supabase'

interface TaskRow {
  id: string
  user_id: string
  roadmap_id: string
  title: string
  description: string | null
  is_completed: boolean
  due_date: string | null
  created_at: string
  updated_at: string
}

export function ProgressPage() {
  useDocumentTitle('Progress — SkillPilot AI')

  const [tasks, setTasks] = useState<TaskRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true
    let channel: ReturnType<typeof supabase.channel> | null = null

    const fetchTasks = async () => {
      const { data: userData, error: userError } =
        await supabase.auth.getUser()

      if (userError || !userData.user) {
        if (isMounted) {
          setError('Unable to identify user. Please login again.')
          setLoading(false)
        }
        return
      }

      const userId = userData.user.id

      const { data, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (!isMounted) return

      if (fetchError) {
        setError(fetchError.message)
      } else {
        setTasks(data ?? [])
        setError('')
      }

      setLoading(false)

      // Subscribe to real-time task changes
      if (!channel) {
        channel = supabase
          .channel(`progress-tasks-${userId}`)
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'tasks',
              filter: `user_id=eq.${userId}`,
            },
            () => {
              void fetchTasks()
            },
          )
          .subscribe()
      }
    }

    void fetchTasks()

    return () => {
      isMounted = false

      if (channel) {
        void supabase.removeChannel(channel)
      }
    }
  }, [])

  const completedTasks = tasks.filter(
    (task) => task.is_completed,
  ).length

  const pendingTasks = tasks.length - completedTasks

  const completionPercentage =
    tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0

  // Last 7 days task creation activity
  const weeklyActivity = useMemo(() => {
    const today = new Date()
    const activity = []

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(today.getDate() - i)

      const dayTasks = tasks.filter((task) => {
        const taskDate = new Date(task.created_at)

        return (
          taskDate.getFullYear() === date.getFullYear() &&
          taskDate.getMonth() === date.getMonth() &&
          taskDate.getDate() === date.getDate()
        )
      })

      activity.push({
        day: date.toLocaleDateString('en-US', {
          weekday: 'short',
        }),
        tasks: dayTasks.length,
      })
    }

    return activity
  }, [tasks])

  const totalWeeklyTasks = weeklyActivity.reduce(
    (sum, item) => sum + item.tasks,
    0,
  )

  if (loading) {
    return (
      <div className="sp-surface p-8 text-center text-sm text-[#817B91]">
        Loading your progress...
      </div>
    )
  }

  if (error) {
    return (
      <div className="sp-surface p-6 text-center text-sm text-red-500">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Statistics */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Tasks"
          value={tasks.length}
          helper="All your learning tasks"
          accent="lavender"
          icon={<Clock className="h-4 w-4" />}
        />

        <StatCard
          label="Completed Tasks"
          value={completedTasks}
          helper="Successfully completed"
          accent="mint"
          icon={<Award className="h-4 w-4" />}
        />

        <StatCard
          label="Pending Tasks"
          value={pendingTasks}
          helper="Tasks waiting to complete"
          accent="lavender"
          icon={<Flame className="h-4 w-4" />}
        />

        <StatCard
          label="Completion Rate"
          value={`${completionPercentage}%`}
          helper="Overall task completion"
          accent="mint"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      {/* Weekly Activity */}
      <section className="sp-surface min-w-0 p-4 sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
            Weekly Task Activity
          </h2>

          <p className="mt-0.5 text-xs text-[#817B91]">
            Your daily task creation activity
          </p>
        </div>

        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={weeklyActivity}
              margin={{
                top: 10,
                right: 12,
                left: -16,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="lavenderFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#8B5CF6"
                    stopOpacity={0.26}
                  />
                  <stop
                    offset="95%"
                    stopColor="#F7F5FF"
                    stopOpacity={0.04}
                  />
                </linearGradient>
              </defs>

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
                allowDecimals={false}
                tick={{ fill: '#817B91', fontSize: 12 }}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: '10px',
                  border: '1px solid #E9E3FA',
                  fontSize: '12px',
                }}
              />

              <Area
                type="monotone"
                dataKey="tasks"
                name="Tasks Added"
                stroke="#8B5CF6"
                strokeWidth={2.5}
                fill="url(#lavenderFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-2 text-xs text-[#817B91]">
          Total tasks added this week:{' '}
          <strong className="text-[#6D4AE6]">
            {totalWeeklyTasks}
          </strong>
        </p>
      </section>

      {/* Task Progress Breakdown */}
      <section className="sp-surface p-4 sm:p-5">
        <h2 className="text-sm font-bold text-[#29243A] sm:text-base">
          Task Progress Breakdown
        </h2>

        <p className="mt-0.5 text-xs text-[#817B91]">
          Your overall learning task completion
        </p>

        <div className="mt-5 space-y-5">
          {/* Completed */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="flex items-center gap-2 font-semibold text-[#29243A]">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                Completed Tasks
              </span>

              <span className="text-[#817B91]">
                {completedTasks} ({tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0}%)
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
              <div
                className="h-full rounded-full bg-green-500 transition-all duration-300"
                style={{
                  width: `${tasks.length ? (completedTasks / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>

          {/* Pending */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-[#29243A]">
                Pending Tasks
              </span>

              <span className="text-[#817B91]">
                {pendingTasks} ({tasks.length ? Math.round((pendingTasks / tasks.length) * 100) : 0}%)
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F5FF]">
              <div
                className="sp-lavender-gradient h-full rounded-full transition-all duration-300"
                style={{
                  width: `${tasks.length ? (pendingTasks / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>

          {/* Overall Progress */}
          <div className="border-t border-[#E9E3FA] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#29243A]">
                Overall Progress
              </span>

              <span className="text-lg font-bold text-[#6D4AE6]">
                {completionPercentage}%
              </span>
            </div>

            <p className="mt-1 text-xs text-[#817B91]">
              {completedTasks} out of {tasks.length} tasks completed.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
