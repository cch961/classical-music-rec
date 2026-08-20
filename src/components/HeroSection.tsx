import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Music, Sparkles } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal to-transparent z-10" />
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-gold/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-3xl" />
        {/* Sheet music lines */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cream/[0.02] to-transparent"
            style={{ top: `${40 + i * 12}%` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-xs font-medium text-gold uppercase tracking-wider">
              Curated Classical Recordings
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream leading-tight mb-6 text-balance">
            Find the <span className="text-gradient">perfect</span>
            <br />
            recording.
          </h1>

          <p className="text-lg md:text-xl text-cream/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Every masterpiece has been recorded dozens of times.
            We help you discover the performances that truly shine —
            from legendary classics to hidden gems.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/composers"
              className="btn-primary text-base px-8 py-3.5 inline-flex items-center gap-2"
            >
              <Music className="w-4 h-4" />
              Explore Composers
            </Link>
            <Link
              to="/recommendations"
              className="btn-ghost text-base px-8 py-3.5"
            >
              View Recommendations
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center justify-center gap-8 md:gap-16 mt-16"
        >
          {[
            { value: '12', label: 'Composers' },
            { value: '30+', label: 'Works' },
            { value: '40+', label: 'Recordings' },
            { value: '5', label: 'Periods' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-serif font-bold text-cream">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-cream/40 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
