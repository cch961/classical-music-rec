import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Recording } from '../types'
import { worksById } from '../data/works'
import { composersById } from '../data/composers'
import { Star, Award, Mic } from 'lucide-react'

export default function RecordingCard({ recording, index }: { recording: Recording; index: number }) {
  const work = worksById[recording.workId]
  const composer = work ? composersById[work.composerId] : null
  const levelColors: Record<string, string> = {
    essential: 'bg-gold/15 text-gold border-gold/30',
    'highly-recommended': 'bg-gold/10 text-gold-light border-gold/20',
    notable: 'bg-cream/5 text-cream/60 border-cream/20',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/works/${recording.workId}`}
        className="glass-card glass-card-hover p-6 block group h-full"
      >
        {/* Recommendation badge */}
        {recording.recommendationLevel && (
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border mb-4 ${levelColors[recording.recommendationLevel]}`}>
            <Star className="w-3 h-3 fill-current" />
            {recording.recommendationLevel === 'essential' ? 'Essential' :
             recording.recommendationLevel === 'highly-recommended' ? 'Highly Recommended' : 'Notable'}
          </div>
        )}

        {/* Work title */}
        <h3 className="font-serif text-lg font-semibold text-cream group-hover:text-gold transition-colors duration-300 mb-2">
          {work?.title}
        </h3>
        <p className="text-sm text-cream/50 mb-4">
          {composer?.name}
        </p>

        {/* Performers */}
        <div className="space-y-2 mb-4">
          {recording.conductor && (
            <div className="flex items-center gap-2 text-sm text-cream/60">
              <Mic className="w-3.5 h-3.5 text-cream/30 flex-shrink-0" />
              <span>{recording.conductor}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-cream/60">
            <span className="text-cream/30 text-xs font-medium uppercase tracking-wider">Orch.</span>
            <span className="truncate">{recording.orchestra}</span>
          </div>
          {recording.soloist && (
            <div className="flex items-center gap-2 text-sm text-cream/50">
              <span className="text-cream/30 text-xs font-medium uppercase tracking-wider">Sol.</span>
              <span className="truncate">{recording.soloist}</span>
            </div>
          )}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-cream/40">
          <span>{recording.year}</span>
          <span className="text-cream/20">·</span>
          <span>{recording.label}</span>
        </div>

        {/* Awards */}
        {recording.awards.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
            {recording.awards.map(award => (
              <span
                key={award}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-xs text-cream/50"
              >
                <Award className="w-3 h-3 text-gold/60" />
                {award}
              </span>
            ))}
          </div>
        )}
      </Link>
    </motion.div>
  )
}
