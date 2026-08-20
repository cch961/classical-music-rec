import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Work } from '../types'
import { composersById } from '../data/composers'
import { recordingsByWorkId } from '../data/recordings'
import { ArrowRight, Disc, Star } from 'lucide-react'

export default function WorkCard({ work, index }: { work: Work; index: number }) {
  const composer = composersById[work.composerId]
  const recs = recordingsByWorkId[work.id] ?? []
  const recommendedCount = recs.filter(r => r.isRecommended).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link
        to={`/works/${work.id}`}
        className="glass-card glass-card-hover p-5 block group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Category badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs text-cream/40 mb-3">
              <Disc className="w-3 h-3" />
              {work.category}
            </div>

            {/* Title */}
            <h3 className="font-serif text-lg font-semibold text-cream group-hover:text-gold transition-colors duration-300">
              {work.title}
            </h3>

            {/* Composer */}
            <p className="text-sm text-cream/50 mt-1">
              {composer?.name}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-cream/40">
              <span>{work.key}</span>
              {work.opusNumber && (
                <>
                  <span className="text-cream/20">·</span>
                  <span>{work.opusNumber}</span>
                </>
              )}
              <span className="text-cream/20">·</span>
              <span>{work.yearComposed}</span>
            </div>

            {/* Recording count + recommended */}
            {recs.length > 0 && (
              <div className="flex items-center gap-3 mt-3">
                <span className="text-xs text-cream/40">
                  {recs.length} recording{recs.length !== 1 ? 's' : ''}
                </span>
                {recommendedCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-xs text-gold">
                    <Star className="w-3 h-3 fill-gold" />
                    {recommendedCount} recommended
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Arrow */}
          <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 group-hover:border-gold/40 transition-all duration-300">
            <ArrowRight className="w-4 h-4 text-cream/40 group-hover:text-gold transition-colors" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
