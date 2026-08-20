import { Period } from '../types'

const periods: { key: Period | 'All'; label: string }[] = [
  { key: 'All', label: 'All Periods' },
  { key: 'Baroque', label: 'Baroque' },
  { key: 'Classical', label: 'Classical' },
  { key: 'Romantic', label: 'Romantic' },
  { key: '20th Century', label: '20th Century' },
  { key: 'Contemporary', label: 'Contemporary' },
]

export default function PeriodFilter({
  selected,
  onChange,
}: {
  selected: Period | 'All'
  onChange: (p: Period | 'All') => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {periods.map(p => (
        <button
          key={p.key}
          onClick={() => onChange(p.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            selected === p.key
              ? 'bg-gold/15 text-gold border border-gold/30'
              : 'bg-white/[0.03] text-cream/50 border border-white/[0.06] hover:text-cream hover:border-white/[0.15]'
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}
