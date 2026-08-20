import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Composer } from '../types'

export default function ComposerCard({ composer, index }: { composer: Composer; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        to={`/composers/${composer.slug}`}
        className="glass-card glass-card-hover p-6 block group h-full"
      >
        {/* Portrait */}
        <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-white/[0.06] group-hover:border-gold/40 transition-all duration-500">
          <img
            src={composer.portraitUrl}
            alt={composer.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        </div>

        {/* Name */}
        <h3 className="font-serif text-lg font-semibold text-cream group-hover:text-gold transition-colors duration-300 mb-1">
          {composer.name}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-2 text-xs text-cream/40 mb-3">
          <span className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
            {composer.period}
          </span>
          <span>
            {composer.born}–{composer.died ?? 'present'}
          </span>
        </div>

        {/* Bio preview */}
        <p className="text-sm text-cream/50 leading-relaxed line-clamp-3">
          {composer.bio}
        </p>
      </Link>
    </motion.div>
  )
}
