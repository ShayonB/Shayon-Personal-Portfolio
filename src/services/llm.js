/**
 * LLM abstraction layer.
 *
 * Priority for generation:  Ollama (local) → Groq (cloud)
 * Priority for embeddings:  Ollama (local) → keyword TF-IDF (no external API needed)
 *
 * Visitors without Ollama automatically get Groq for chat and keyword
 * retrieval for RAG — no setup required on their end.
 */

const OLLAMA_BASE = 'http://localhost:11434'
const OLLAMA_CHAT_MODEL = 'llama3'
const OLLAMA_EMBED_MODEL = 'nomic-embed-text'

const GROQ_BASE = 'https://api.groq.com/openai/v1'
const GROQ_MODEL = 'llama-3.1-8b-instant'
const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY

// ── Availability check ─────────────────────────────────────────────────────

let _ollamaAvailable = null // null = unknown, true/false = cached result

async function checkOllama() {
  if (_ollamaAvailable !== null) return _ollamaAvailable
  try {
    const res = await fetch(`${OLLAMA_BASE}/api/tags`, {
      signal: AbortSignal.timeout(1500),
    })
    _ollamaAvailable = res.ok
  } catch {
    _ollamaAvailable = false
  }
  return _ollamaAvailable
}

// Reset cache so the next call re-checks (useful if Ollama starts mid-session)
export function resetOllamaCache() {
  _ollamaAvailable = null
}

// ── Embeddings ─────────────────────────────────────────────────────────────

/**
 * Returns a dense embedding vector for `text`.
 * Falls back to a sparse keyword TF-IDF vector if Ollama is unavailable.
 * The two vector types are NOT cross-comparable — the retrieval layer
 * in rag.js handles this by embedding everything with the same method.
 */
export async function embed(text) {
  if (await checkOllama()) {
    try {
      const res = await fetch(`${OLLAMA_BASE}/api/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: OLLAMA_EMBED_MODEL, prompt: text }),
      })
      if (res.ok) {
        const data = await res.json()
        return { type: 'dense', vector: data.embedding }
      }
    } catch {
      // fall through to keyword
    }
  }
  return { type: 'keyword', vector: keywordVector(text) }
}

// ── Keyword TF-IDF fallback ────────────────────────────────────────────────

const STOP_WORDS = new Set([
  'a','an','the','and','or','but','in','on','at','to','for','of','with',
  'by','from','is','are','was','were','be','been','has','have','had',
  'do','does','did','will','would','could','should','may','might','it',
  'its','this','that','these','those','i','he','she','they','we','you',
  'his','her','their','our','my','your','also','about','as','into',
])

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
}

// Returns a plain object { term: tf_score } — used as sparse vector
function keywordVector(text) {
  const tokens = tokenize(text)
  const freq = {}
  for (const t of tokens) freq[t] = (freq[t] ?? 0) + 1
  const max = Math.max(...Object.values(freq), 1)
  const vec = {}
  for (const [t, f] of Object.entries(freq)) vec[t] = f / max
  return vec
}

// ── Similarity ─────────────────────────────────────────────────────────────

export function similarity(a, b) {
  if (a.type === 'dense' && b.type === 'dense') {
    return cosineDense(a.vector, b.vector)
  }
  // Both should be same type since we embed everything consistently
  if (a.type === 'keyword' && b.type === 'keyword') {
    return cosineSparse(a.vector, b.vector)
  }
  return 0
}

function cosineDense(a, b) {
  let dot = 0, na = 0, nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1)
}

function cosineSparse(a, b) {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)])
  let dot = 0, na = 0, nb = 0
  for (const k of keys) {
    const av = a[k] ?? 0
    const bv = b[k] ?? 0
    dot += av * bv
    na += av * av
    nb += bv * bv
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1)
}

// ── Chat (streaming) ───────────────────────────────────────────────────────

/**
 * Streams a chat response. Tries Ollama first, then Groq.
 * @param {Array<{role: string, content: string}>} messages
 * @param {(token: string) => void} onToken
 * @returns {Promise<string>} full response
 */
export async function chatStream(messages, onToken) {
  if (await checkOllama()) {
    try {
      return await ollamaChat(messages, onToken)
    } catch {
      // fall through to Groq
    }
  }
  if (GROQ_KEY) {
    return groqChat(messages, onToken)
  }
  throw new Error('NO_PROVIDER')
}

// ── Ollama chat ────────────────────────────────────────────────────────────

async function ollamaChat(messages, onToken) {
  const res = await fetch(`${OLLAMA_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: OLLAMA_CHAT_MODEL, messages, stream: true }),
  })
  if (!res.ok) throw new Error(`Ollama chat ${res.status}`)

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let full = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    for (const line of decoder.decode(value, { stream: true }).split('\n').filter(Boolean)) {
      try {
        const token = JSON.parse(line).message?.content ?? ''
        if (token) { full += token; onToken?.(token) }
      } catch { /* skip */ }
    }
  }
  return full
}

// ── Groq chat ──────────────────────────────────────────────────────────────

async function groqChat(messages, onToken) {
  const res = await fetch(`${GROQ_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_KEY}`,
    },
    body: JSON.stringify({ model: GROQ_MODEL, messages, stream: true }),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Groq error ${res.status}: ${err}`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let full = ''
  let buf = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buf += decoder.decode(value, { stream: true })
    const lines = buf.split('\n')
    buf = lines.pop() // keep incomplete last line
    for (const line of lines) {
      const trimmed = line.replace(/^data: /, '').trim()
      if (!trimmed || trimmed === '[DONE]') continue
      try {
        const token = JSON.parse(trimmed).choices?.[0]?.delta?.content ?? ''
        if (token) { full += token; onToken?.(token) }
      } catch { /* skip */ }
    }
  }
  return full
}

// ── Convenience: single non-streaming response (for contact form) ──────────

export async function generate(prompt) {
  let result = ''
  await chatStream(
    [{ role: 'user', content: prompt }],
    (token) => { result += token }
  )
  return result
}
