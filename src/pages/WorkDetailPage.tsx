import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { worksById } from '../data/works'
import { composersById } from '../data/composers'
import { recordingsByWorkId } from '../data/recordings'
import VersionComparisonTable from '../components/VersionComparisonTable'
import { ArrowLeft, Clock, Disc, Music, List } from 'lucide-react'

export default function WorkDetailPage() {
  const { workId } = useParams<{ workId: string }>()
  const work = workId ? worksById[workId] : undefined

  if (!work) {
    return (
      <div className="pt-24 md:pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="section-title mb-4">Work Not Found</h1>
          <Link to="/composers" className="btn-ghost inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Browse Composers
          </Link>
        </div>
      </div>
    )
  }

  const composer = composersById[work.composerId]
  const recs = recordingsByWorkId[work.id] ?? []
  const recommendedCount = recs.filter(r => r.isRecommended).length

  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          {composer && (
            <Link
              to={`/composers/${composer.slug}`}
              className="inline-flex items-center gap-2 text-sm text-cream/40 hover:text-cream transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {composer.name}
            </Link>
          )}
        </motion.div>

        {/* Work Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          {/* Category badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-cream/50 mb-4">
            <Disc className="w-3 h-3" />
            {work.category}
          </div>

          <h1 className="font-serif text-3xl md:text-5xl font-bold text-cream mb-3">
            {work.title}
          </h1>

          {composer && (
            <Link
              to={`/composers/${composer.slug}`}
              className="text-lg text-gold hover:text-gold-light transition-colors"
            >
              {composer.name}
            </Link>
          )}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-cream/40">
            {work.key && <span>{work.key}</span>}
            {work.opusNumber && (
              <>
                <span className="text-cream/20">·</span>
                <span>{work.opusNumber}</span>
              </>
            )}
            <span className="text-cream/20">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {work.yearComposed}
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 text-cream/50 leading-relaxed max-w-3xl">
            {work.description}
          </p>

          {/* Movements */}
          {work.movements.length > 0 && work.movements[0] !== work.title && (
            <div className="mt-6 glass-card p-5 inline-block">
              <div className="flex items-center gap-2 text-xs text-cream/40 uppercase tracking-wider mb-3">
                <List className="w-3.5 h-3.5" />
                Movements
              </div>
              <ol className="space-y-1.5">
                {work.movements.map((mov, i) => (
                  <li key={i} className="text-sm text-cream/60 flex items-start gap-2">
                    <span className="text-cream/30 font-mono text-xs mt-0.5">{i + 1}.</span>
                    {mov}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </motion.div>

        {/* Version Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold font-medium mb-3">
                <Music className="w-3 h-3" />
                Recordings
              </div>
              <h2 className="font-serif text-2xl font-semibold text-cream">
                Compare Recordings
              </h2>
              <p className="text-sm text-cream/40 mt-1">
                {recs.length} recording{recs.length !== 1 ? 's' : ''} · {recommendedCount} recommended
              </p>
            </div>
          </div>

          {recs.length > 0 ? (
            <VersionComparisonTable recordings={recs} />
          ) : (
            <div className="glass-card p-12 text-center">
              <Music className="w-10 h-10 text-cream/20 mx-auto mb-3" />
              <p className="text-cream/30">No recordings available for this work yet.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
