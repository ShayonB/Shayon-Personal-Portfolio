import { knowledgeChunks } from '@/data/knowledge'
import { embed, similarity, chatStream } from '@/services/llm'

// In-memory cache of { id, text, embedding } for all knowledge chunks
let chunkCache = null

async function getChunkEmbeddings() {
  if (chunkCache) return chunkCache
  chunkCache = await Promise.all(
    knowledgeChunks.map(async (chunk) => ({
      id: chunk.id,
      text: chunk.text,
      embedding: await embed(chunk.text),
    }))
  )
  return chunkCache
}

async function retrieve(query, topK = 4) {
  const [queryEmbedding, chunks] = await Promise.all([
    embed(query),
    getChunkEmbeddings(),
  ])

  return chunks
    .map((chunk) => ({ ...chunk, score: similarity(queryEmbedding, chunk.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
}

/**
 * RAG query with streaming.
 * @param {string} query
 * @param {Array<{role,content}>} history  prior conversation turns
 * @param {(token: string) => void} onToken  called for each streamed token
 * @returns {Promise<string>} full response
 */
export async function ragQuery(query, history = [], onToken) {
  const relevant = await retrieve(query)
  const context = relevant.map((c) => c.text).join('\n\n')

  const systemPrompt = `You are a helpful assistant for Shayon Biswas's portfolio website. Answer questions about Shayon using only the provided context. Be concise and friendly. If the context doesn't contain enough info, say so honestly.

Context about Shayon:
${context}`

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-6),
    { role: 'user', content: query },
  ]

  return chatStream(messages, onToken)
}

/**
 * Pre-warm embeddings in the background when the home page loads.
 * Silently no-ops if the embedding service is unavailable.
 */
export function prewarmEmbeddings() {
  getChunkEmbeddings().catch(() => {})
}
