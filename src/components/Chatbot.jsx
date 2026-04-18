import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ragQuery } from '@/services/rag'
import { checkRateLimit, formatReset } from '@/services/rateLimit'

const SUGGESTED = [
  "What projects has Shayon built?",
  "Tell me about his research",
  "What's his tech stack?",
  "Is he open to internships?",
]

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-text-muted"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  )
}

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-6 h-6 rounded-full bg-accent-red flex items-center justify-center text-white text-xs font-bold shrink-0 mr-2 mt-0.5">
          S
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'bg-accent-red text-white rounded-tr-sm'
            : 'bg-[#1a1a1a] text-text-primary rounded-tl-sm border border-border'
        }`}
      >
        {msg.content}
      </div>
    </motion.div>
  )
}

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm Shayon's AI assistant. Ask me anything about his work, research, or background.",
    },
  ])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [rateLimited, setRateLimited] = useState(null) // null | { resetInMs }
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streaming])

  // history for multi-turn context (exclude the initial greeting)
  const history = messages.slice(1).map(({ role, content }) => ({ role, content }))

  const send = useCallback(async (text) => {
    const query = text.trim()
    if (!query || streaming) return
    setRateLimited(null)
    setInput('')

    const rl = checkRateLimit('chatbot')
    if (!rl.allowed) {
      setRateLimited(rl)
      return
    }

    const userMsg = { role: 'user', content: query }
    setMessages((prev) => [...prev, userMsg])
    setStreaming(true)

    // Add a placeholder assistant message we'll stream into
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }])

    try {
      await ragQuery(query, history, (token) => {
        setMessages((prev) => {
          const updated = [...prev]
          updated[updated.length - 1] = {
            role: 'assistant',
            content: updated[updated.length - 1].content + token,
          }
          return updated
        })
      })
    } catch (err) {
      console.error(err)
      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = {
          role: 'assistant',
          content:
            "I couldn't connect to the local AI. Make sure Ollama is running with `ollama serve` and you've pulled both `llama3` and `nomic-embed-text`.",
        }
        return updated
      })
      // keep error state but don't need a separate flag — message bubble shows it
    } finally {
      setStreaming(false)
      inputRef.current?.focus()
    }
  }, [streaming, history])

  const handleSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-thin">
        {messages.map((msg, i) => (
          <Message key={i} msg={msg} />
        ))}
        {streaming && messages[messages.length - 1]?.content === '' && (
          <div className="flex justify-start">
            <div className="w-6 h-6 rounded-full bg-accent-red flex items-center justify-center text-white text-xs font-bold shrink-0 mr-2 mt-0.5">
              S
            </div>
            <div className="bg-[#1a1a1a] border border-border rounded-2xl rounded-tl-sm">
              <TypingIndicator />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested prompts — only show before user has typed */}
      <AnimatePresence>
        {messages.length === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 pb-3 flex flex-wrap gap-2"
          >
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs border border-border text-text-muted hover:border-accent-red hover:text-accent-red rounded-full px-3 py-1.5 transition-colors"
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rate limit banner */}
      <AnimatePresence>
        {rateLimited && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-3 mb-2 px-3 py-2 rounded-lg bg-amber-400/5 border border-amber-400/20 text-amber-400 text-xs"
          >
            Daily limit reached (20 messages) — {formatReset(rateLimited.resetInMs)}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-border p-3 flex gap-2"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={rateLimited ? 'Daily limit reached…' : 'Ask anything about Shayon…'}
          disabled={streaming || !!rateLimited}
          className="flex-1 bg-bg border border-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-red transition-colors disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim() || !!rateLimited}
          className="btn-primary px-4 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {streaming ? (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M8 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </form>
    </div>
  )
}
