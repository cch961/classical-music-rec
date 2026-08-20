import { useState } from 'react'
import { Recording } from '../types'
import RecordingRow from './RecordingRow'
import { ArrowUpDown } from 'lucide-react'

type SortKey = 'year' | 'conductor' | 'label' | 'recommendation'

export default function VersionComparisonTable({ recordings }: { recordings: Recording[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('recommendation')
  const [sortAsc, setSortAsc] = useState(true)

  const sorted = [...recordings].sort((a, b) => {
    // Always put recommended first when sorting by recommendation
    if (sortKey === 'recommendation') {
      const order = { essential: 0, 'highly-recommended': 1, notable: 2, undefined: 3 }
      const aOrder = order[a.recommendationLevel ?? 'undefined'] ?? 3
      const bOrder = order[b.recommendationLevel ?? 'undefined'] ?? 3
      return sortAsc ? aOrder - bOrder : bOrder - aOrder
    }
    if (sortKey === 'year') {
      return sortAsc ? a.year - b.year : b.year - a.year
    }
    const aVal = (a[sortKey] ?? '').toLowerCase()
    const bVal = (b[sortKey] ?? '').toLowerCase()
    return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
  })

  const essential = sorted.filter(r => r.recommendationLevel === 'essential')
  const recommended = sorted.filter(r => r.recommendationLevel === 'highly-recommended')
  const notable = sorted.filter(r => r.recommendationLevel === 'notable')
  const rest = sorted.filter(r => !r.recommendationLevel)

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc)
    } else {
      setSortKey(key)
      setSortAsc(true)
    }
  }

  const SortButton = ({ sortKey: key, label }: { sortKey: SortKey; label: string }) => (
    <button
      onClick={() => toggleSort(key)}
      className={`text-xs font-medium transition-colors flex items-center gap-1 ${
        sortKey === key ? 'text-gold' : 'text-cream/40 hover:text-cream/70'
      }`}
    >
      {label}
      <ArrowUpDown className="w-3 h-3" />
    </button>
  )

  return (
    <div>
      {/* Sort controls */}
      <div className="flex items-center gap-4 mb-6 px-1">
        <span className="text-xs text-cream/40 uppercase tracking-wider">Sort by:</span>
        <SortButton sortKey="recommendation" label="Recommendation" />
        <SortButton sortKey="year" label="Year" />
        <SortButton sortKey="conductor" label="Conductor" />
        <SortButton sortKey="label" label="Label" />
      </div>

      {/* Header */}
      <div className="hidden md:flex items-center gap-5 px-6 py-2 mb-2 text-xs text-cream/30 uppercase tracking-wider">
        <div className="w-8 flex-shrink-0"></div>
        <div className="flex-1">Performance</div>
        <div className="w-12 text-right">Year</div>
        <div className="w-36">Label</div>
        <div className="w-20">Awards</div>
        <div className="w-4"></div>
      </div>

      {/* Sections */}
      {essential.length > 0 && (
        <div className="mb-6">
          <div className="text-xs text-gold font-semibold uppercase tracking-wider mb-3 px-1">
            ★ Essential Recordings
          </div>
          <div className="space-y-2">
            {essential.map((rec, i) => (
              <RecordingRow key={rec.id} recording={rec} index={i} />
            ))}
          </div>
        </div>
      )}

      {recommended.length > 0 && (
        <div className="mb-6">
          <div className="text-xs text-gold-light font-semibold uppercase tracking-wider mb-3 px-1">
            Highly Recommended
          </div>
          <div className="space-y-2">
            {recommended.map((rec, i) => (
              <RecordingRow key={rec.id} recording={rec} index={i} />
            ))}
          </div>
        </div>
      )}

      {(notable.length > 0 || rest.length > 0) && (
        <div>
          {notable.length > 0 && (
            <>
              <div className="text-xs text-cream/40 font-semibold uppercase tracking-wider mb-3 px-1">
                Also Notable
              </div>
              <div className="space-y-2 mb-4">
                {notable.map((rec, i) => (
                  <RecordingRow key={rec.id} recording={rec} index={i} />
                ))}
              </div>
            </>
          )}
          {rest.length > 0 && (
            <div className="space-y-2">
              {rest.map((rec, i) => (
                <RecordingRow key={rec.id} recording={rec} index={i} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
