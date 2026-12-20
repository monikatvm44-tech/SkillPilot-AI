
import { useEffect, useMemo, useState } from 'react'
import {
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  Code2,
  FileText,
  Filter,
  GraduationCap,
  Layers3,
  Loader2,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
  Trophy,
  Video,
  Brain,
  X,
} from 'lucide-react'

import { supabase } from '../../supabase'
import { cn } from '../../utils/cn'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

type Task = {
  id: string
  title: string
  duration: number
  type: 'video' | 'reading' | 'practice' | 'quiz'
  completed: boolean
}

type Module = {
  id: string
  title: string
  description: string
  week: string
  status: 'completed' | 'in-progress' | 'locked'
  tasks: Task[]
}

type Roadmap = {
  id: string
  title: string
  category: string
  level: string
  duration: number
  progress: number
  status: 'active' | 'completed' | 'paused'
  modules: Module[]
}

const STORAGE_KEY = 'skillpilot-roadmaps'

const starterModules = [
  {
    title: 'Foundation & Fundamentals',
    description: 'Build a strong foundation with essential concepts.',
    tasks: [
      'Understand the fundamentals',
      'Learn important concepts',
      'Practice basic examples',
      'Complete foundation assessment',
    ],
  },
  {
    title: 'Core Skills & Concepts',
    description: 'Develop the essential skills for your learning goal.',
    tasks: [
      'Study core concepts',
      'Explore practical examples',
      'Complete hands-on exercises',
      'Revise important topics',
    ],
  },
  {
    title: 'Practical Implementation',
    description: 'Apply your knowledge through real-world exercises.',
    tasks: [
      'Understand project structure',
      'Build a practice project',
      'Debug and improve your work',
      'Complete practical assessment',
    ],
  },
  {
    title: 'Advanced Learning',
    description: 'Explore advanced topics and improve problem-solving.',
    tasks: [
      'Learn advanced concepts',
      'Study real-world use cases',
      'Practice problem solving',
      'Complete advanced exercises',
    ],
  },
  {
    title: 'Final Project & Revision',
    description: 'Build a final project and revise what you learned.',
    tasks: [
      'Plan your final project',
      'Implement the project',
      'Test and improve your project',
      'Complete final revision',
    ],
  },
]

function createRoadmap(
  title: string,
  category: string,
  level: string,
  duration: number,
): Roadmap {
  const modules: Module[] = starterModules.map((item, index) => ({
    id: crypto.randomUUID(),
    title: item.title,
    description: item.description,
    week: `Module ${index + 1}`,
    status: index === 0 ? 'in-progress' : 'locked',
    tasks: item.tasks.map((task, taskIndex) => ({
      id: crypto.randomUUID(),
      title: task,
      duration: 30,
      type:
        taskIndex === 0
          ? 'video'
          : taskIndex === 1
            ? 'reading'
            : taskIndex === 2
              ? 'practice'
              : 'quiz',
      completed: false,
    })),
  }))

  return {
    id: crypto.randomUUID(),
    title,
    category,
    level,
    duration,
    progress: 0,
    status: 'active',
    modules,
  }
}

function getTaskIcon(type: Task['type']) {
  switch (type) {
    case 'video':
      return Video
    case 'reading':
      return FileText
    case 'practice':
      return Code2
    case 'quiz':
      return Brain
  }
}

export default function RoadmapsPage() {
  useDocumentTitle('My Roadmaps — SkillPilot AI')

  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState('')

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [, setExpandedModule] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)

  const [goal, setGoal] = useState('')
  const [category, setCategory] = useState('Technology')
  const [level, setLevel] = useState('Beginner')
  const [duration, setDuration] = useState('30')

  useEffect(() => {
    loadRoadmaps()
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(roadmaps))
    }
  }, [roadmaps, loading])

  async function loadRoadmaps() {
    setLoading(true)
    setError('')

    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (saved) {
        const parsed = JSON.parse(saved) as Roadmap[]
        setRoadmaps(parsed)
        setSelectedId(parsed[0]?.id ?? null)
        return
      }

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { data, error: profileError } = await supabase
          .from('onboarding_profiles')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle()

        if (profileError) throw profileError

        if (data?.learning_goal) {
          const roadmap = createRoadmap(
            data.learning_goal,
            data.category || 'Technology',
            data.experience_level || 'Beginner',
            Number(data.duration_days) || 30,
          )

          setRoadmaps([roadmap])
          setSelectedId(roadmap.id)
        }
      }
    } catch (err) {
      console.error(err)
      setError('Unable to load roadmaps. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectedRoadmap = useMemo(
    () => roadmaps.find((item) => item.id === selectedId) ?? null,
    [roadmaps, selectedId],
  )

  const filteredRoadmaps = useMemo(
    () =>
      roadmaps.filter((item) => {
        const matchesSearch = item.title
          .toLowerCase()
          .includes(search.toLowerCase())

        const matchesFilter =
          filter === 'All' ||
          (filter === 'Active' && item.status === 'active') ||
          (filter === 'Completed' && item.status === 'completed') ||
          (filter === 'Paused' && item.status === 'paused')

        return matchesSearch && matchesFilter
      }),
    [roadmaps, search, filter],
  )

  const completedTasks = roadmaps.reduce(
    (sum, item) =>
      sum +
      item.modules.reduce(
        (moduleSum, module) =>
          moduleSum + module.tasks.filter((task) => task.completed).length,
        0,
      ),
    0,
  )

  const completedRoadmaps = roadmaps.filter(
    (item) => item.status === 'completed',
  ).length

  const overallProgress =
    roadmaps.length > 0
      ? Math.round(
          roadmaps.reduce((sum, item) => sum + item.progress, 0) /
            roadmaps.length,
        )
      : 0

  function createNewRoadmap() {
    if (!goal.trim()) {
      setError('Please enter your learning goal.')
      return
    }

    setCreating(true)
    setError('')

    try {
      const roadmap = createRoadmap(
        goal.trim(),
        category,
        level,
        Number(duration),
      )

      setRoadmaps((previous) => [roadmap, ...previous])
      setSelectedId(roadmap.id)
      setExpandedModule(roadmap.modules[0]?.id ?? null)

      setShowModal(false)
      setGoal('')
      setCategory('Technology')
      setLevel('Beginner')
      setDuration('30')
    } catch (err) {
      console.error(err)
      setError('Unable to create roadmap.')
    } finally {
      setCreating(false)
    }
  }

  function toggleTask(moduleId: string, taskId: string) {
    setRoadmaps((previous) =>
      previous.map((roadmap) => {
        if (roadmap.id !== selectedId) return roadmap

        const modules = roadmap.modules.map((module) => {
          if (module.id !== moduleId) return module

          const tasks = module.tasks.map((task) =>
            task.id === taskId
              ? { ...task, completed: !task.completed }
              : task,
          )

          return {
            ...module,
            tasks,
            status: tasks.every((task) => task.completed)
              ? 'completed'
              : tasks.some((task) => task.completed)
                ? 'in-progress'
                : 'locked',
          } as Module
        })

        const firstIncomplete = modules.findIndex(
          (module) => module.status !== 'completed',
        )

        const updatedModules = modules.map((module, index) => {
          if (module.status === 'completed') return module

          return {
            ...module,
            status:
              index === firstIncomplete ? 'in-progress' : 'locked',
          } as Module
        })

        const allTasks = updatedModules.flatMap((module) => module.tasks)
        const done = allTasks.filter((task) => task.completed).length
        const progress = Math.round((done / allTasks.length) * 100)

        return {
          ...roadmap,
          modules: updatedModules,
          progress,
          status: progress === 100 ? 'completed' : 'active',
        }
      }),
    )
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-[#8064E9]" size={32} />
          <p className="mt-4 text-sm text-[#817B91]">
            Loading your roadmaps...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-8 pb-10">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#8064E9]">
            <GraduationCap size={17} />
            Learning Workspace
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#29243A] sm:text-3xl">
            My Roadmaps
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#817B91]">
            Your learning journey, organized into achievable steps.
            Track your progress and reach your goals.
          </p>
        </div>

        <button
          onClick={() => {
            setError('')
            setShowModal(true)
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8064E9] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#7053D8]"
        >
          <Plus size={18} />
          Create New Roadmap
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button onClick={() => setError('')}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Total Roadmaps',
            value: roadmaps.length,
            icon: Layers3,
          },
          {
            label: 'Completed Tasks',
            value: completedTasks,
            icon: CheckCircle2,
          },
          {
            label: 'Overall Progress',
            value: `${overallProgress}%`,
            icon: TrendingUp,
          },
          {
            label: 'Completed Roadmaps',
            value: completedRoadmaps,
            icon: Trophy,
          },
        ].map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#EEEAF6] bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-[#817B91]">
                {item.label}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-3xl font-bold text-[#29243A]">
                  {item.value}
                </p>
                <Icon size={25} className="text-[#8064E9]" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Roadmap List */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#29243A]">
              Your Learning Paths
            </h2>
            <p className="mt-1 text-sm text-[#817B91]">
              Select a roadmap to view your learning journey.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A39CAF]"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search roadmaps..."
                className="w-full rounded-xl border border-[#E9E3F5] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#8064E9] sm:w-52"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#817B91]"
              />
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="w-full appearance-none rounded-xl border border-[#E9E3F5] bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-[#8064E9] sm:w-36"
              >
                <option>All</option>
                <option>Active</option>
                <option>Completed</option>
                <option>Paused</option>
              </select>
            </div>
          </div>
        </div>

        {filteredRoadmaps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DCD3F1] bg-white px-6 py-12 text-center">
            <BookOpen size={30} className="mx-auto text-[#8064E9]" />
            <h3 className="mt-4 font-semibold text-[#29243A]">
              No roadmaps found
            </h3>
            <p className="mt-2 text-sm text-[#817B91]">
              Create a learning roadmap to get started.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-5 rounded-xl bg-[#8064E9] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Create Roadmap
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredRoadmaps.map((roadmap) => (
              <button
                key={roadmap.id}
                onClick={() => setSelectedId(roadmap.id)}
                className={cn(
                  'rounded-2xl border bg-white p-5 text-left transition',
                  selectedId === roadmap.id
                    ? 'border-[#8064E9] shadow-lg'
                    : 'border-[#EEEAF6] shadow-sm hover:border-[#CFC2F5]',
                )}
              >
                <div className="flex items-start justify-between">
                  <Code2 size={23} className="text-[#8064E9]" />

                  <span className="rounded-full bg-[#F1EDFF] px-3 py-1 text-xs font-semibold text-[#8064E9]">
                    {roadmap.status}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#29243A]">
                  {roadmap.title}
                </h3>

                <p className="mt-1 text-xs text-[#817B91]">
                  {roadmap.category} · {roadmap.level}
                </p>

                <div className="mt-5 flex justify-between text-xs">
                  <span>Learning progress</span>
                  <span className="font-bold text-[#8064E9]">
                    {roadmap.progress}%
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#F0EDF5]">
                  <div
                    className="h-full rounded-full bg-[#8064E9]"
                    style={{ width: `${roadmap.progress}%` }}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#817B91]">
                  <span>
                    {roadmap.modules.reduce(
                      (sum, module) =>
                        sum +
                        module.tasks.filter((task) => task.completed).length,
                      0,
                    )}
                    /{roadmap.modules.reduce(
                      (sum, module) => sum + module.tasks.length,
                      0,
                    )}{' '}
                    tasks
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock3 size={13} />
                    {roadmap.duration} days
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Selected Roadmap */}
      {selectedRoadmap && (
        <section className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#30234D] via-[#514078] to-[#8064E9] p-6 text-white shadow-xl sm:p-8">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                {selectedRoadmap.category}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                {selectedRoadmap.level}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {selectedRoadmap.title}
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs text-white/65">Total Modules</p>
                <p className="mt-2 text-2xl font-bold">
                  {selectedRoadmap.modules.length}
                </p>
              </div>

              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs text-white/65">Duration</p>
                <p className="mt-2 text-2xl font-bold">
                  {selectedRoadmap.duration} days
                </p>
              </div>

              <div className="col-span-2 rounded-xl bg-white/10 p-4 sm:col-span-1">
                <p className="text-xs text-white/65">Completed Tasks</p>
                <p className="mt-2 text-2xl font-bold">
                  {selectedRoadmap.modules.reduce(
                    (sum, module) =>
                      sum +
                      module.tasks.filter((task) => task.completed).length,
                    0,
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#29243A]">
              Your Learning Modules
            </h3>

            {selectedRoadmap.modules.map((module, moduleIndex) => {
              const done = module.tasks.filter(
                (task) => task.completed,
              ).length

              const total = module.tasks.length

              const progress =
                total > 0 ? Math.round((done / total) * 100) : 0

              return (
                <div
                  key={module.id}
                  className="overflow-hidden rounded-2xl border border-[#E9E3FA] bg-white shadow-sm"
                >
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-[#29243A]">
                          Module {moduleIndex + 1}: {module.title}
                        </h4>
                        <p className="mt-1 text-xs text-[#817B91]">
                          {done} of {total} tasks completed
                        </p>
                      </div>

                      <span className="font-semibold text-[#8064E9]">
                        {progress}%
                      </span>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#F0ECF8]">
                      <div
                        className="h-full rounded-full bg-[#8064E9]"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="mt-5 space-y-3">
                      {module.tasks.map((task) => {
                        const Icon = getTaskIcon(task.type)

                        return (
                          <button
                            key={task.id}
                            onClick={() =>
                              toggleTask(module.id, task.id)
                            }
                            className="flex w-full items-center gap-3 rounded-xl bg-[#FAF9FD] p-3 text-left"
                          >
                            <div
                              className={cn(
                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full',
                                task.completed
                                  ? 'bg-[#8064E9] text-white'
                                  : 'bg-white text-[#8064E9]',
                              )}
                            >
                              {task.completed ? (
                                <Check size={15} />
                              ) : (
                                <Icon size={15} />
                              )}
                            </div>

                            <span
                              className={cn(
                                'flex-1 text-sm font-medium',
                                task.completed
                                  ? 'text-[#817B91] line-through'
                                  : 'text-[#29243A]',
                              )}
                            >
                              {task.title}
                            </span>

                            <span className="text-xs text-[#817B91]">
                              {task.completed ? 'Completed' : 'Pending'}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* CREATE ROADMAP MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#29243A]">
                  Create New Roadmap
                </h2>
                <p className="mt-1 text-sm text-[#817B91]">
                  Set your learning goal to get started.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#29243A]">
                  Learning Goal
                </label>

                <input
                  value={goal}
                  onChange={(event) => setGoal(event.target.value)}
                  placeholder="Example: Become a Frontend Developer"
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#8064E9]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#29243A]">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm"
                >
                  <option>Technology</option>
                  <option>Design</option>
                  <option>Business</option>
                  <option>Marketing</option>
                  <option>Data Science</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#29243A]">
                  Experience Level
                </label>

                <select
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#29243A]">
                  Duration
                </label>

                <select
                  value={duration}
                  onChange={(event) => setDuration(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm"
                >
                  <option value="30">30 Days</option>
                  <option value="60">60 Days</option>
                  <option value="90">90 Days</option>
                </select>
              </div>

              <button
                onClick={createNewRoadmap}
                disabled={creating || !goal.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8064E9] py-3 font-semibold text-white transition hover:bg-[#7053D8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {creating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Create Roadmap
                  </>
                )}
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-[#817B91] hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
