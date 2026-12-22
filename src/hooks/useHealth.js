import { useState, useEffect } from 'react'
import { fetchHealth } from '../api/health'

export default function useHealth() {
  const [result, setResult] = useState({ kind: 'loading' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    async function check() {
      const start = performance.now()
      let response
      try {
        response = await fetchHealth(controller.signal)
      } catch (err) {
        response = { kind: err.code === 'ECONNABORTED' ? 'timeout' : 'offline' }
      }
      if (!controller.signal.aborted) setResult({
        ...response, time: new Date().toLocaleTimeString('ko-KR', {hour12:false}),
        ms: Math.round(performance.now() - start)
      })
    }
    check()
    return () => controller.abort()
  }, [attempt])
  function retry() {
    setResult({ kind: 'loading' })
    setAttempt(n => n + 1)
  }
  return { ...result, retry }
}
