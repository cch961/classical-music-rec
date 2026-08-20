import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { composersBySlug } from '../data/composers'
import { worksByComposerId } from '../data/works'
import { recordingsByWorkId } from '../data/recordings'
import WorkCard from '../components/WorkCard'
import { ArrowLeft, Clock, MapPin, Music } from 'lucide-react'

export default function ComposerDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const composer = slug ? composersBySlug[slug] : undefined

  if (!composer) {
    return (
      <div className="pt-24 md:pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="section-title mb-4">Composer Not Found</h1>
          <Link to="/composers" className="btn-ghost inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Composers
          </Link>
        </div>
      </div>
    )
  }

  const composerWorks = worksByComposerId[composer.id] ?? []

  // Group works by category
  const grouped = composerWorks.reduce<Record<string, typeof composerWorks>>((acc, work) => {
    if (!acc[work.category]) acc[work.category] = []
    acc[work.category].push(work)
    return acc
  }, {})

  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/composers"
            className="inline-flex items-center gap-2 text-sm text-cream/40 hover:text-cream transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Composers
          </Link>
        </motion.div>

        {/* Composer Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 md:p-12 mb-12"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Portrait */}
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden border-2 border-white/[0.08] flex-shrink-0">
              <img
                src={composer.portraitUrl}
                alt={composer.name}
                className="w-full h-full object-cover grayscale"
              />
            </div>

            <div className="flex-1">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold font-medium mb-4">
                {composer.period}
              </div>

              <h1 className="font-serif text-3xl md:text-5xl font-bold text-cream mb-4">
                {composer.name}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-cream/40 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {composer.born} – {composer.died ?? 'present'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {composer.nationality}
                </span>
              </div>

              {/* Bio */}
              <p className="text-cream/60 leading-relaxed text-sm md:text-base max-w-3xl">
                {composer.bio}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Works */}
        <div className="space-y-10">
          {Object.entries(grouped).map(([category, catWorks]) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-5">
                <h2 className="font-serif text-xl font-semibold text-cream">
                  {category}
                </h2>
                <span className="text-xs text-cream/30">
                  {catWorks.length} work{catWorks.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {catWorks.map((work, i) => (
                  <WorkCard key={work.id} work={work} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {composerWorks.length === 0 && (
          <div className="text-center py-20">
            <Music className="w-12 h-12 text-cream/20 mx-auto mb-4" />
            <p className="text-cream/30">No works available for this composer yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
