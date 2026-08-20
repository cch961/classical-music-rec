import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Recording } from '../types'
import { Star, Award, ChevronDown, ExternalLink } from 'lucide-react'

export default function RecordingRow({ recording, index }: { recording: Recording; index: number }) {
  const [expanded, setExpanded] = useState(false)

  const levelBadge = recording.recommendationLevel === 'essential'
    ? 'bg-gold text-charcoal font-semibold'
    : recording.recommendationLevel === 'highly-recommended'
    ? 'bg-gold/20 text-gold'
    : recording.recommendationLevel === 'notable'
    ? 'bg-cream/5 text-cream/60'
    : null

  const levelLabel = recording.recommendationLevel === 'essential'
    ? 'Essential'
    : recording.recommendationLevel === 'highly-recommended'
    ? 'Highly Recommended'
    : recording.recommendationLevel === 'notable'
    ? 'Notable'
    : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <div
        onClick={() => setExpanded(!expanded)}
        className={`glass-card cursor-pointer transition-all duration-300 group ${
          recording.isRecommended
            ? 'border-gold/15 hover:border-gold/30'
            : 'hover:border-white/[0.12]'
        } ${expanded ? 'border-gold/30 bg-white/[0.06]' : ''}`}
      >
        {/* Main row */}
        <div className="flex items-center gap-3 md:gap-5 px-4 md:px-6 py-4">
          {/* Recommendation */}
          <div className="flex-shrink-0 w-8">
            {recording.isRecommended && (
              <Star className={`w-5 h-5 ${recording.recommendationLevel === 'essential' ? 'fill-gold text-gold' : 'fill-gold/40 text-gold/60'}`} />
            )}
          </div>

          {/* Level badge */}
          {levelBadge && (
            <div className={`hidden sm:block flex-shrink-0 px-2.5 py-1 rounded-full text-xs ${levelBadge}`}>
              {levelLabel}
            </div>
          )}

          {/* Conductor / Soloist */}
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-cream truncate">
              {recording.conductor || recording.soloist || recording.orchestra}
            </div>
            <div className="text-xs text-cream/40 truncate mt-0.5">
              {recording.conductor && recording.soloist
                ? `${recording.orchestra} · ${recording.soloist}`
                : recording.conductor
                ? recording.orchestra
                : recording.soloist
                ? recording.orchestra
                : ''}
            </div>
          </div>

          {/* Year */}
          <div className="flex-shrink-0 text-sm text-cream/50 w-12 text-right">
            {recording.year}
          </div>

          {/* Label */}
          <div className="hidden md:block flex-shrink-0 text-sm text-cream/40 w-36 truncate">
            {recording.label}
          </div>

          {/* Awards count */}
          <div className="hidden lg:flex flex-shrink-0 items-center gap-1 text-xs text-cream/40 w-20">
            {recording.awards.length > 0 && (
              <>
                <Award className="w-3 h-3 text-gold/60" />
                {recording.awards.length}
              </>
            )}
          </div>

          {/* Expand arrow */}
          <ChevronDown className={`flex-shrink-0 w-4 h-4 text-cream/30 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-4 md:px-12 pb-5 pt-2 border-t border-white/[0.06] space-y-3">
                {/* Review notes */}
                <p className="text-sm text-cream/60 leading-relaxed">
                  {recording.reviewNotes}
                </p>

                {/* Awards list */}
                {recording.awards.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {recording.awards.map(award => (
                      <span
                        key={award}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-cream/50"
                      >
                        <Award className="w-3 h-3 text-gold/60" />
                        {award}
                      </span>
                    ))}
                  </div>
                )}

                {/* Spotify link placeholder */}
                {recording.spotifyUrl && (
                  <a
                    href={recording.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-xs text-gold hover:text-gold-light transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Listen on Spotify
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
