import { Bot, Send, Sparkles, Loader2, AlertCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import type { AssistantMessage } from '../../types'
import { cn } from '../../utils/cn'
import { supabase } from '../../supabase'

const SUGGESTED_QUESTIONS = [
  'Adjust my roadmap for 45 mins/day',
  'Summarize this week’s focus topics',
  'Recommend a weekend mini-project',
  'How do I prepare for TypeScript interviews?',
]

export function AssistantPage() {
  useDocumentTitle('AI Learning Assistant — SkillPilot AI')

  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hey! I am your SkillPilot AI Study Coach. Ask me anything about your learning roadmap, programming, projects or career preparation!',
      timestamp: 'Just now',
    },
  ])

  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()

    if (!trimmed || loading) return

    const userMessage: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: 'Just now',
    }

    setMessages((prev) => [...prev, userMessage])
    setPrompt('')
    setError('')
    setLoading(true)

    try {
      const { data, error: functionError } =
        await supabase.functions.invoke('Ai-Assistant', {
          body: { message: trimmed },
        })
      
      if (functionError) {
  console.error('AI Assistant Function Error:', functionError)
  console.error('Error Context:', functionError.context)
  throw new Error(functionError.message)
}  

      if (!data?.success || !data?.reply) {
        throw new Error(data?.error || 'Unable to generate AI response.')
      }

      const assistantMessage: AssistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: 'Just now',
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Something went wrong.'

      setError(errorMessage)

      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content:
            'Sorry, I could not generate a response. Please check your connection and try again.',
          timestamp: 'Just now',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(prompt)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] p-3.5 text-xs text-[#065F46]">
        <Sparkles className="h-4 w-4 shrink-0" />
        <div>
          <p className="font-bold">SkillPilot AI is connected</p>
          <p className="mt-0.5 text-[#047857]">
            Ask questions and get personalized learning guidance.
          </p>
        </div>
      </div>

      <div className="sp-surface flex flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E9E3FA] bg-gradient-to-r from-white to-[#F7F5FF]/70 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <span className="sp-lavender-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs">
              <Bot className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#29243A]">
                SkillPilot Study Coach
              </h2>
              <p className="text-xs text-[#817B91]">
                Your personalized AI learning assistant
              </p>
            </div>
          </div>
          <Badge tone="lavender">AI Assistant</Badge>
        </div>

        <div className="max-h-[500px] min-h-[300px] space-y-3.5 overflow-y-auto bg-white p-4 sm:p-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'flex flex-col gap-1',
                msg.role === 'user' ? 'items-end' : 'items-start',
              )}
            >
              <div
                className={cn(
                  'max-w-2xl whitespace-pre-wrap rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm',
                  msg.role === 'user'
                    ? 'sp-lavender-gradient text-white shadow-xs'
                    : 'border border-[#E9E3FA] bg-[#F7F5FF]/75 text-[#29243A]',
                )}
              >
                {msg.content}
              </div>
              <span className="px-1 text-[11px] text-[#817B91]">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#817B91]">
              <Loader2 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
              SkillPilot AI is thinking...
            </div>
          )}
        </div>

        <div className="border-t border-[#E9E3FA] bg-[#F7F5FF]/45 p-4">
          {error && (
            <div className="mb-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#817B91]">
            Suggested questions
          </p>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(item)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E3FA] bg-white px-2.5 py-1 text-xs font-medium text-[#29243A] transition-colors hover:border-[#8B5CF6] hover:bg-[#F7F5FF] hover:text-[#6D4AE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Sparkles className="h-3 w-3 text-[#8B5CF6]" />
                {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask your learning question..."
              disabled={loading}
              className="h-10 min-w-0 flex-1 rounded-lg border border-[#E9E3FA] bg-white px-3 text-sm text-[#29243A] placeholder:text-[#817B91]/70 focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/15 disabled:opacity-60"
            />

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading || !prompt.trim()}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Send</span>
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}