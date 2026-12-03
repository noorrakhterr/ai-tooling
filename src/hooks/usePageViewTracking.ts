import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Fires one usage event per navigation, so active-user/page-popularity
 * reporting works without any per-page instrumentation. Fire-and-forget —
 * a failed tracking call should never block or break the page itself.
 */
export function usePageViewTracking() {
  const location = useLocation()

  useEffect(() => {
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: location.pathname }),
    }).catch(() => {})
  }, [location.pathname])
}
