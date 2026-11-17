import { Link } from 'react-router-dom'
import type { Phase } from '../types'
import { usePassportStore } from '../state/usePassportStore'
import { useTools } from '../hooks/useTools'
import { ToolCard } from './ToolCard'
import { ADD_AI_TOOL_FORM_URL } from '../data/links'

interface PhasePanelProps {
  phase: Phase
  /** When true, renders without the outer card chrome (for nesting inside another card). */
  embedded?: boolean
}

export function PhasePanel({ phase, embedded = false }: PhasePanelProps) {
  // Select the array itself, not the isPhaseStamped function — a stable
  // function reference never changes, so selecting it wouldn't re-render
  // this component when stampedPhaseIds actually updates.
  const stampedPhaseIds = usePassportStore((state) => state.stampedPhaseIds)
  const unstampPhase = usePassportStore((state) => state.unstampPhase)
  const { tools } = useTools()
  const suggestedTools = tools.filter((tool) => tool.phaseIds.includes(phase.id))
  const stamped = stampedPhaseIds.includes(phase.id)

  return (
    <div className={embedded ? '' : 'rounded-2xl border border-slate-200 bg-white p-5'}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{phase.title}</h2>
          <p className="mt-1 text-sm text-slate-600">{phase.description}</p>
        </div>
        {stamped && (
          <button
            type="button"
            onClick={() => unstampPhase(phase.id)}
            className="flex-shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-200"
            title="Click to remove stamp"
          >
            Stamped ✓ · Undo
          </button>
        )}
      </div>
      {suggestedTools.length === 0 ? (
        <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
          No suggested tools yet for this phase.
        </p>
      ) : (
        <div className={embedded ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 gap-3 sm:grid-cols-2'}>
          {suggestedTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} phaseIdToStamp={phase.id} />
          ))}
        </div>
      )}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <span>Add my own tool:</span>
        <a
          href={ADD_AI_TOOL_FORM_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 transition-colors hover:bg-slate-200"
        >
          Public
        </a>
        <Link
          to={`/my-tools?openAdd=1&phase=${phase.id}`}
          className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 transition-colors hover:bg-slate-200"
        >
          Private
        </Link>
      </div>
    </div>
  )
}
