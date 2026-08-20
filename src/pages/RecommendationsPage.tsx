import { motion } from 'framer-motion'
import { recordings } from '../data/recordings'
import { worksById } from '../data/works'
import { composersById } from '../data/composers'
import RecordingCard from '../components/RecordingCard'
import { Star, Sparkles, BookOpen, Heart } from 'lucide-react'

const playlists = [
  {
    title: 'Essential Recordings',
    description: 'The definitive recordings that every classical music lover should know. These are the benchmarks against which all others are measured.',
    icon: Star,
    filter: (r: typeof recordings[0]) => r.recommendationLevel === 'essential',
  },
  {
    title: 'Best for Beginners',
    description: 'New to classical music? Start here. These recordings are not only great performances but also welcoming entry points to the repertoire.',
    icon: Heart,
    filter: (r: typeof recordings[0]) => r.recommendationLevel === 'essential' || r.recommendationLevel === 'highly-recommended',
  },
  {
    title: 'Historically Informed',
    description: 'Period-instrument performances that aim to recreate the sound world the composers themselves would have known. Transparent textures, brisk tempos, and vivid colors.',
    icon: Sparkles,
    filter: (r: typeof recordings[0]) =>
      r.orchestra.toLowerCase().includes('baroque') ||
      r.orchestra.toLowerCase().includes('révolutionnaire') ||
      r.orchestra.toLowerCase().includes('concentus') ||
      r.conductor.toLowerCase().includes('gardiner') ||
      r.conductor.toLowerCase().includes('harnoncourt'),
  },
  {
    title: 'Hidden Gems',
    description: 'Lesser-known recordings that deserve more attention. Not the usual suspects, but performances of extraordinary quality.',
    icon: BookOpen,
    filter: (r: typeof recordings[0]) =>
      r.recommendationLevel === 'notable' ||
      (r.isRecommended && r.recommendationLevel !== 'essential'),
  },
]

export default function RecommendationsPage() {
  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold font-medium mb-4">
            <Star className="w-3 h-3 fill-gold" />
            Curated Collections
          </div>
          <h1 className="section-title mb-4">Recommendations</h1>
          <p className="text-cream/40 max-w-2xl">
            Hand-picked recordings organized into curated collections. Whether you're a seasoned collector or
            just beginning your classical journey, find the perfect recording here.
          </p>
        </motion.div>

        {/* Playlists */}
        <div className="space-y-20">
          {playlists.map((playlist, pi) => {
            const filtered = recordings.filter(playlist.filter)
            return (
              <motion.section
                key={playlist.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: pi * 0.1 }}
              >
                {/* Section header */}
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                    <playlist.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-cream mb-2">
                      {playlist.title}
                    </h2>
                    <p className="text-sm text-cream/40 max-w-2xl leading-relaxed">
                      {playlist.description}
                    </p>
                    <p className="text-xs text-cream/30 mt-2">
                      {filtered.length} recording{filtered.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {/* Cards */}
                {filtered.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((rec, i) => (
                      <RecordingCard key={rec.id} recording={rec} index={i} />
                    ))}
                  </div>
                ) : (
                  <div className="glass-card p-8 text-center">
                    <p className="text-cream/30">No recordings match this collection's criteria.</p>
                  </div>
                )}
              </motion.section>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass-card p-10 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/3 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-serif text-2xl font-semibold text-cream mb-3">
                Can't find what you're looking for?
              </h2>
              <p className="text-cream/40 mb-6">
                Browse the full catalog of composers and works.
              </p>
              <a href="/composers" className="btn-primary inline-flex items-center gap-2">
                Browse All Composers
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
