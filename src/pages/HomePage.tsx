import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import { composers } from '../data/composers'
import { recordings } from '../data/recordings'
import { worksById } from '../data/works'
import { composersById } from '../data/composers'
import RecordingCard from '../components/RecordingCard'
import { Period } from '../types'
import { Music, Piano, Mic, Disc, Star } from 'lucide-react'

const periodEmoji: Record<Period, string> = {
  'Baroque': '🏰',
  'Classical': '🎻',
  'Romantic': '🌹',
  '20th Century': '🎨',
  'Contemporary': '🔮',
}

const categories = [
  { key: 'Symphony', label: 'Symphony', icon: Music },
  { key: 'Concerto', label: 'Concerto', icon: Piano },
  { key: 'Opera', label: 'Opera', icon: Mic },
  { key: 'Chamber', label: 'Chamber', icon: Disc },
  { key: 'Solo Piano', label: 'Solo Piano', icon: Star },
]

export default function HomePage() {
  // Featured picks: top essential recordings
  const essentials = recordings.filter(r => r.recommendationLevel === 'essential').slice(0, 4)

  // Featured composers
  const featuredComposers = composers.filter(c =>
    ['bach', 'beethoven', 'mozart', 'chopin', 'tchaikovsky', 'debussy'].includes(c.id)
  )

  return (
    <div>
      <HeroSection />

      {/* Browse by Period */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title mb-4">Browse by Period</h2>
          <p className="text-cream/40 max-w-xl mx-auto">
            Explore classical music across five centuries of masterpieces.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {(Object.entries(periodEmoji) as [Period, string][]).map(([period, emoji], i) => (
            <motion.div
              key={period}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/composers?period=${encodeURIComponent(period)}`}
                className="glass-card glass-card-hover p-6 flex flex-col items-center text-center gap-3 group h-full"
              >
                <span className="text-3xl">{emoji}</span>
                <span className="font-serif text-sm font-semibold text-cream group-hover:text-gold transition-colors">
                  {period}
                </span>
                <span className="text-xs text-cream/40">
                  {composers.filter(c => c.period === period).length} composers
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editor's Picks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="subtle-line mb-12" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold font-medium mb-4">
            <Star className="w-3 h-3 fill-gold" />
            Editor's Picks
          </div>
          <h2 className="section-title">Essential Recordings</h2>
          <p className="text-cream/40 mt-2 max-w-xl">
            Our highest recommendations — recordings that define how these works should be heard.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {essentials.map((rec, i) => (
            <RecordingCard key={rec.id} recording={rec} index={i} />
          ))}
        </div>
      </section>

      {/* Browse by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="subtle-line mb-12" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title mb-4">Browse by Category</h2>
          <p className="text-cream/40 max-w-xl mx-auto">
            Find recordings by genre and instrumentation.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="glass-card glass-card-hover p-6 flex flex-col items-center text-center gap-3 group h-full">
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:border-gold/30 transition-all duration-300">
                  <cat.icon className="w-5 h-5 text-gold/70 group-hover:text-gold transition-colors" />
                </div>
                <span className="font-serif text-sm font-semibold text-cream group-hover:text-gold transition-colors">
                  {cat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Composers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="subtle-line mb-12" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="section-title">Featured Composers</h2>
          <p className="text-cream/40 mt-2 max-w-xl">
            Dive into the lives and works of the greatest composers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredComposers.map(composer => (
            <motion.div
              key={composer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to={`/composers/${composer.slug}`}
                className="glass-card glass-card-hover p-6 flex items-center gap-5 group"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/[0.06] group-hover:border-gold/40 transition-all duration-500 flex-shrink-0">
                  <img
                    src={composer.portraitUrl}
                    alt={composer.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-semibold text-cream group-hover:text-gold transition-colors truncate">
                    {composer.name}
                  </h3>
                  <p className="text-xs text-cream/40 mt-1">
                    {composer.period} · {composer.born}–{composer.died ?? 'present'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link to="/composers" className="btn-ghost inline-flex items-center gap-2">
            View All Composers
          </Link>
        </motion.div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-card p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="section-title mb-4">Ready to explore?</h2>
            <p className="text-cream/50 max-w-lg mx-auto mb-8">
              From Bach to Shostakovich, discover the recordings that bring classical music to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/composers" className="btn-primary">
                Browse Composers
              </Link>
              <Link to="/recommendations" className="btn-ghost">
                Curated Picks
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
