import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { composers } from '../data/composers'
import { worksByComposerId } from '../data/works'
import ComposerCard from '../components/ComposerCard'
import PeriodFilter from '../components/PeriodFilter'
import { Period } from '../types'
import { Music } from 'lucide-react'

export default function ComposersPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const periodParam = searchParams.get('period') as Period | null
  const [filter, setFilter] = useState<Period | 'All'>(periodParam ?? 'All')

  const filtered = useMemo(() => {
    if (filter === 'All') return composers
    return composers.filter(c => c.period === filter)
  }, [filter])

  const handleFilter = (p: Period | 'All') => {
    setFilter(p)
    setSearchParams(p === 'All' ? {} : { period: p })
  }

  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-cream/50 mb-4">
            <Music className="w-3 h-3" />
            Browse Composers
          </div>
          <h1 className="section-title mb-3">Composers</h1>
          <p className="text-cream/40 max-w-xl">
            Explore the great composers of classical music, from Baroque masters to 20th-century innovators.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="mb-10">
          <PeriodFilter selected={filter} onChange={handleFilter} />
        </div>

        {/* Count */}
        <p className="text-sm text-cream/30 mb-6">
          {filtered.length} composer{filtered.length !== 1 ? 's' : ''}
          {filter !== 'All' && ` in ${filter}`}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((composer, i) => (
            <ComposerCard key={composer.id} composer={composer} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-cream/30">No composers found for this period.</p>
          </div>
        )}
      </div>
    </div>
  )
}
