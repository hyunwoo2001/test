import axios from 'axios'

export function classify(code, data) {
  if (code === 503 && !data) return 'database'
  if (code !== 200 && code !== 503) return 'offline'
  const count = data?.matchedTables
  if (!Number.isInteger(count) || count < 0 || count > 17 ||
      typeof data.btreeGist !== 'boolean' || typeof data.exclusions !== 'boolean') return 'invalid'
  const ready = count === 17 && data.btreeGist && data.exclusions
  if (ready && code === 200 && data.status === 'UP') return 'ok'
  if (!ready && code === 503 && data.status === 'DOWN') return 'partial'
  return 'invalid'
}

export async function fetchHealth(signal) {
  const { status, data } = await axios.get('/api/health', {
    signal, timeout: 7000, validateStatus: () => true
  })
  const kind = classify(status, data)
  return { kind, data: ['ok', 'partial'].includes(kind) ? data : null }
}
