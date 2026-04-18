/**
 * Client-side rate limiter backed by localStorage.
 * Automatically bypassed on localhost so development is never interrupted.
 *
 * Limits (per 24-hour rolling window):
 *   chatbot  — 20 messages
 *   contact  — 3 submissions
 */

const LIMITS = {
  chatbot: { max: 20, windowMs: 24 * 60 * 60 * 1000 },
  contact: { max: 3,  windowMs: 24 * 60 * 60 * 1000 },
}

function isLocalhost() {
  const h = window.location.hostname
  return h === 'localhost' || h === '127.0.0.1' || h === '::1'
}

function storageKey(key) {
  return `rl_${key}`
}

/**
 * Check whether a request is allowed and, if so, record it.
 *
 * @param {'chatbot'|'contact'} key
 * @returns {{ allowed: boolean, remaining: number, resetInMs?: number }}
 *   - allowed    — true if the request should proceed
 *   - remaining  — requests left in the current window (Infinity on localhost)
 *   - resetInMs  — ms until the oldest entry expires (only set when blocked)
 */
export function checkRateLimit(key) {
  if (isLocalhost()) return { allowed: true, remaining: Infinity }

  const limit = LIMITS[key]
  if (!limit) return { allowed: true, remaining: Infinity }

  const now = Date.now()
  let timestamps = []

  try {
    timestamps = JSON.parse(localStorage.getItem(storageKey(key)) || '[]')
  } catch {
    timestamps = []
  }

  // Drop entries older than the window
  const recent = timestamps.filter((ts) => now - ts < limit.windowMs)

  if (recent.length >= limit.max) {
    // Tell the UI how long until the oldest entry rolls off
    const resetInMs = limit.windowMs - (now - recent[0])
    return { allowed: false, remaining: 0, resetInMs }
  }

  // Record this request
  recent.push(now)
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(recent))
  } catch {
    // localStorage full or unavailable — allow anyway
  }

  return { allowed: true, remaining: limit.max - recent.length }
}

/**
 * Human-readable countdown string, e.g. "resets in 2h 14m".
 */
export function formatReset(resetInMs) {
  const totalSeconds = Math.ceil(resetInMs / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  if (h > 0) return `resets in ${h}h ${m}m`
  return `resets in ${m}m`
}
