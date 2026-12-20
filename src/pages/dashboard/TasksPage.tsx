
import { Plus, Trash2, Pencil, Save, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { ProgressCard } from '../../components/ProgressCard'
import { TaskCard } from '../../components/TaskCard'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { supabase } from '../../supabase'
import type { LearningTask } from '../../types'

type TaskFilter = 'all' | 'pending' | 'completed'

interface TaskRow {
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

function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message

  if (err && typeof err === 'object' && 'message' in err) {
    return String(err.message)
  }

  return 'Something went wrong. Please try again.'
}

function mapTask(row: TaskRow): LearningTask {
  return {
    id: row.id,
    title: row.title,
    roadmapTitle: 'Personal Study',
    durationMinutes: 30,
    category: 'Self Study',
    type: 'Practice',
    completed: row.is_completed,
    dueLabel: row.is_completed
      ? 'Completed'
      : row.due_date === getTodayDate()
        ? 'Due today'
        : 'Pending',
  }
}

export function TasksPage() {
  useDocumentTitle('Daily Tasks — SkillPilot AI')

  const [tasks, setTasks] = useState<LearningTask[]>([])
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null)

  // Edit task states
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  const [editTaskTitle, setEditTaskTitle] = useState('')
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null)

  const [error, setError] = useState('')

  // Fetch tasks from Supabase
  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true)
      setError('')

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser()

        if (authError) throw authError
        if (!user) throw new Error('Please login to view your tasks.')

        const { data, error: fetchError } = await supabase
          .from('tasks')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })

        if (fetchError) throw fetchError

        setTasks(((data ?? []) as TaskRow[]).map(mapTask))
      } catch (err) {
        console.error('FETCH TASK ERROR:', err)
        setError(getErrorMessage(err))
      } finally {
        setLoading(false)
      }
    }

    void fetchTasks()
  }, [])

  const completedCount = tasks.filter((task) => task.completed).length

  const percentage = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  // Toggle task completion
  const handleToggle = async (taskId: string) => {
    const selectedTask = tasks.find((task) => task.id === taskId)
    if (!selectedTask) return

    const updatedStatus = !selectedTask.completed
    setError('')

    try {
      const { error: updateError } = await supabase
        .from('tasks')
        .update({
          is_completed: updatedStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', taskId)

      if (updateError) throw updateError

      setTasks((previous) =>
        previous.map((task) =>
          task.id === taskId
            ? {
                ...task,
                completed: updatedStatus,
                dueLabel: updatedStatus ? 'Completed' : 'Due today',
              }
            : task,
        ),
      )
    } catch (err) {
      console.error('UPDATE TASK ERROR:', err)
      setError(getErrorMessage(err))
    }
  }

  // Start editing a task
  const handleStartEdit = (task: LearningTask) => {
    setEditingTaskId(task.id)
    setEditTaskTitle(task.title)
    setError('')
  }

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTaskId(null)
    setEditTaskTitle('')
  }

  // Save edited task to Supabase
  const handleSaveEdit = async (taskId: string) => {
    const updatedTitle = editTaskTitle.trim()

    if (!updatedTitle) {
      setError('Task title cannot be empty.')
      return
    }

    if (updatedTitle.length > 200) {
      setError('Task title cannot exceed 200 characters.')
      return
    }

    const selectedTask = tasks.find((task) => task.id === taskId)
    if (!selectedTask) return

    if (updatedTitle === selectedTask.title) {
      handleCancelEdit()
      return
    }

    setUpdatingTaskId(taskId)
    setError('')

    try {
      const { data, error: updateError } = await supabase
        .from('tasks')
        .update({
          title: updatedTitle,
          updated_at: new Date().toISOString(),
        })
        .eq('id', taskId)
        .select('id')
        .maybeSingle()

      if (updateError) throw updateError

      if (!data) {
        throw new Error(
          'Task could not be updated. Please check your permissions.',
        )
      }

      setTasks((previous) =>
        previous.map((task) =>
          task.id === taskId
            ? { ...task, title: updatedTitle }
            : task,
        ),
      )

      setEditingTaskId(null)
      setEditTaskTitle('')
    } catch (err) {
      console.error('EDIT TASK ERROR:', err)
      setError(getErrorMessage(err))
    } finally {
      setUpdatingTaskId(null)
    }
  }

  // Delete task from Supabase
  const handleDeleteTask = async (taskId: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?',
    )

    if (!confirmed || deletingTaskId) return

    setDeletingTaskId(taskId)
    setError('')

    try {
      const { data, error: deleteError } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)
        .select('id')
        .maybeSingle()

      if (deleteError) throw deleteError

      if (!data) {
        throw new Error(
          'Task could not be deleted. Please check your permissions.',
        )
      }

      setTasks((previous) =>
        previous.filter((task) => task.id !== taskId),
      )

      if (editingTaskId === taskId) {
        handleCancelEdit()
      }
    } catch (err) {
      console.error('DELETE TASK ERROR:', err)
      setError(getErrorMessage(err))
    } finally {
      setDeletingTaskId(null)
    }
  }

  // Add task to latest roadmap
  const handleAddTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const title = newTaskTitle.trim()
    if (!title || saving) return

    setSaving(true)
    setError('')

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()

      if (authError) throw authError
      if (!user) throw new Error('Please login before adding a task.')

      const { data: roadmap, error: roadmapError } = await supabase
        .from('roadmaps')
        .select('id, title')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (roadmapError) throw roadmapError

      if (!roadmap) {
        throw new Error('No roadmap found. Please create a roadmap first.')
      }

      const { data, error: insertError } = await supabase
        .from('tasks')
        .insert({
          user_id: user.id,
          roadmap_id: roadmap.id,
          title,
          description:title,
          is_completed: false,
          due_date: getTodayDate(),
        })
        .select('*')
        .single()

      if (insertError) throw insertError

      setTasks((previous) => [
        mapTask(data as TaskRow),
        ...previous,
      ])

      setNewTaskTitle('')
    } catch (err) {
      console.error('ADD TASK ERROR:', err)
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#29243A]">
          Daily Tasks
        </h1>
        <p className="mt-1 text-sm text-[#817B91]">
          Organize your learning and track your daily progress.
        </p>
      </div>

      <ProgressCard
        title="Today's Study Completion"
        subtitle="Track your daily learning progress"
        percentage={percentage}
        completedLabel={`${completedCount} of ${tasks.length} tasks completed`}
        targetLabel="Synced with Supabase"
      />

      <div className="rounded-2xl border border-[#E9E3FA] bg-white p-5">
        <h2 className="mb-3 text-base font-semibold text-[#29243A]">
          Add a New Task
        </h2>

        <form
          onSubmit={handleAddTask}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={newTaskTitle}
            onChange={(event) => setNewTaskTitle(event.target.value)}
            placeholder="Enter your task..."
            maxLength={200}
            className="min-w-0 flex-1 rounded-xl border border-[#E9E3FA] px-4 py-3 text-sm outline-none focus:border-[#8B5CF6]"
          />

          <button
            type="submit"
            disabled={!newTaskTitle.trim() || saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#7746DF] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {saving ? 'Adding...' : 'Add Task'}
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-[#E9E3FA] bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#29243A]">
            Your Tasks
          </h2>

          <div className="flex gap-2">
            {(['all', 'pending', 'completed'] as TaskFilter[]).map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium capitalize transition ${
                    filter === item
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-[#F7F5FF] text-[#817B91] hover:bg-[#EDE7FF]'
                  }`}
                >
                  {item}
                </button>
              ),
            )}
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-10 text-center text-sm text-[#817B91]">
            Loading your tasks...
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-[#29243A]">
              {tasks.length === 0
                ? 'No tasks added yet.'
                : 'No tasks found in this category.'}
            </p>
            <p className="mt-1 text-xs text-[#817B91]">
              Add a task above to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-2"
              >
                <div className="min-w-0 flex-1">
                  {editingTaskId === task.id ? (
                    <form
                      onSubmit={(event) => {
                        event.preventDefault()
                        void handleSaveEdit(task.id)
                      }}
                      className="flex flex-col gap-2 rounded-xl border border-[#D4C8F7] bg-[#F7F5FF] p-3 sm:flex-row"
                    >
                      <input
                        type="text"
                        value={editTaskTitle}
                        onChange={(event) =>
                          setEditTaskTitle(event.target.value)
                        }
                        maxLength={200}
                        autoFocus
                        placeholder="Edit task title..."
                        className="min-w-0 flex-1 rounded-lg border border-[#E9E3FA] bg-white px-3 py-2 text-sm text-[#29243A] outline-none focus:border-[#8B5CF6]"
                      />

                      <div className="flex gap-2">
                        <button
                          type="submit"
                          disabled={
                            !editTaskTitle.trim() ||
                            updatingTaskId !== null
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#22A06B] px-3 py-2 text-xs font-semibold text-white hover:bg-[#188557] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Save className="h-3.5 w-3.5" />
                          {updatingTaskId === task.id
                            ? 'Saving...'
                            : 'Save'}
                        </button>

                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          disabled={updatingTaskId !== null}
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E9E3FA] bg-white px-3 py-2 text-xs font-semibold text-[#817B91] hover:bg-gray-50 disabled:opacity-50"
                        >
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <TaskCard
                      task={task}
                      onToggle={handleToggle}
                      showRoadmap
                    />
                  )}
                </div>

                {editingTaskId !== task.id && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStartEdit(task)}
                      disabled={
                        deletingTaskId !== null ||
                        updatingTaskId !== null
                      }
                      title="Edit task"
                      aria-label={`Edit task: ${task.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9E3FA] text-[#8B5CF6] transition hover:border-[#C4B5FD] hover:bg-[#F7F5FF] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDeleteTask(task.id)}
                      disabled={
                        deletingTaskId !== null ||
                        updatingTaskId !== null
                      }
                      title="Delete task"
                      aria-label={`Delete task: ${task.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingTaskId === task.id ? (
                        <span className="text-xs">...</span>
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
