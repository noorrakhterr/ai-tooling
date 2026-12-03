import { useEffect, useMemo, useState } from 'react'
import { iddb } from '../lib/iddb'
import { useEngagement } from '../hooks/useEngagement'
import { TOOLS } from '../data/tools'
import { ADMIN_EMAIL, PAGE_LABELS } from '../components/TopNav'
import { EmptyState } from '../components/EmptyState'
import type { PageView } from '../types'

const DAY_MS = 24 * 60 * 60 * 1000

function labelForPage(page: string) {
  return PAGE_LABELS.get(page) ?? page
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="font-heading text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  )
}

function BarRow({ label, count, max }: { label: string; count: number; max: number }) {
  const widthPct = max === 0 ? 0 : Math.max(4, (count / max) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="w-36 flex-shrink-0 truncate text-xs font-medium text-slate-600">{label}</span>
      <div className="h-2 flex-1 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-brand-500" style={{ width: `${widthPct}%` }} />
      </div>
      <span className="w-8 flex-shrink-0 text-right text-xs font-medium text-slate-500">{count}</span>
    </div>
  )
}

export function UsagePage() {
  const [pageViews, setPageViews] = useState<PageView[]>([])
  const [loading, setLoading] = useState(true)
  const engagement = useEngagement()
  const isAdmin = engagement.currentUserEmail === ADMIN_EMAIL

  useEffect(() => {
    if (!isAdmin) return
    iddb
      .table<PageView>('page_views')
      .selectAll()
      .then(({ data }) => {
        setPageViews(data ?? [])
        setLoading(false)
      })
  }, [isAdmin])

  const stats = useMemo(() => {
    const now = Date.now()
    const last7 = pageViews.filter((row) => now - new Date(row.created_at).getTime() <= 7 * DAY_MS)
    const last30 = pageViews.filter((row) => now - new Date(row.created_at).getTime() <= 30 * DAY_MS)

    const viewsByPage = new Map<string, number>()
    for (const row of pageViews) {
      viewsByPage.set(row.page, (viewsByPage.get(row.page) ?? 0) + 1)
    }
    const topPages = [...viewsByPage.entries()].sort((a, b) => b[1] - a[1])
    const maxPageViews = topPages[0]?.[1] ?? 0

    return {
      weeklyActiveUsers: new Set(last7.map((row) => row.userEmail)).size,
      monthlyActiveUsers: new Set(last30.map((row) => row.userEmail)).size,
      viewsLast7: last7.length,
      viewsLast30: last30.length,
      topPages,
      maxPageViews,
    }
  }, [pageViews])

  const topTools = useMemo(() => {
    return TOOLS.map((tool) => ({ tool, count: engagement.usageCountForTool(tool.id) }))
      .filter((entry) => entry.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
  }, [engagement])
  const maxToolUsage = topTools[0]?.count ?? 0

  if (engagement.loading) {
    return <p className="text-sm text-slate-500">Loading usage data…</p>
  }

  if (!isAdmin) {
    return <EmptyState title="Not available" message="This page isn't available." />
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading usage data…</p>
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Usage</h1>
        <p className="mt-1 text-sm text-slate-500">
          How often the app is actually getting used — for reporting up to leadership.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Weekly active users" value={stats.weeklyActiveUsers} />
        <StatCard label="Monthly active users" value={stats.monthlyActiveUsers} />
        <StatCard label="Page views (7d)" value={stats.viewsLast7} />
        <StatCard label="Page views (30d)" value={stats.viewsLast30} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Views by page (all time)</h2>
        {stats.topPages.length === 0 ? (
          <p className="mt-2 text-xs text-slate-400">No page views recorded yet.</p>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            {stats.topPages.map(([page, count]) => (
              <BarRow key={page} label={labelForPage(page)} count={count} max={stats.maxPageViews} />
            ))}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Most-used tools</h2>
        {topTools.length === 0 ? (
          <p className="mt-2 text-xs text-slate-400">No tools marked as "in use" yet.</p>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            {topTools.map(({ tool, count }) => (
              <BarRow key={tool.id} label={tool.name} count={count} max={maxToolUsage} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
