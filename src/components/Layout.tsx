import { Link, useLocation } from 'react-router-dom'
import { Search, Music } from 'lucide-react'
import { useState, useEffect } from 'react'
import { composers } from '../data/composers'
import { works } from '../data/works'

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar scrolled={scrolled} currentPath={location.pathname} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

function Navbar({ scrolled, currentPath }: { scrolled: boolean; currentPath: string }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const results = query.trim().length >= 2
    ? [
        ...composers.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map(c => ({
          label: c.name,
          sub: c.period,
          href: `/composers/${c.slug}`,
          type: 'composer' as const,
        })),
        ...works.filter(w => w.title.toLowerCase().includes(query.toLowerCase())).map(w => {
          const composer = composers.find(c => c.id === w.composerId)
          return {
            label: w.title,
            sub: composer?.name ?? '',
            href: `/works/${w.id}`,
            type: 'work' as const,
          }
        }),
      ].slice(0, 8)
    : []

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/90 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center group-hover:bg-gold/25 transition-all duration-300">
              <Music className="w-5 h-5 text-gold" />
            </div>
            <span className="font-serif text-xl font-bold text-cream tracking-tight">
              Classica
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/composers', label: 'Composers' },
              { to: '/recommendations', label: 'Recommendations' },
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  currentPath === link.to
                    ? 'text-gold bg-gold/10'
                    : 'text-cream/60 hover:text-cream hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search + Mobile */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:border-gold/30 hover:bg-white/[0.08] transition-all duration-300"
              >
                <Search className="w-4 h-4 text-cream/60" />
              </button>

              {searchOpen && (
                <div className="absolute right-0 top-12 w-80 sm:w-96">
                  <div className="glass-card p-2 shadow-2xl shadow-black/50">
                    <input
                      type="text"
                      placeholder="Search composers or works..."
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      autoFocus
                      className="w-full bg-transparent text-cream placeholder-cream/30 px-3 py-2.5 text-sm outline-none"
                    />
                    {results.length > 0 && (
                      <div className="mt-2 border-t border-white/[0.06] pt-2">
                        {results.map(r => (
                          <Link
                            key={r.href}
                            to={r.href}
                            onClick={() => { setSearchOpen(false); setQuery('') }}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.05] transition-all duration-200 group"
                          >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                              r.type === 'composer'
                                ? 'bg-gold/10 text-gold'
                                : 'bg-cream/5 text-cream/50'
                            }`}>
                              {r.type === 'composer' ? 'C' : 'W'}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-cream group-hover:text-gold transition-colors">
                                {r.label}
                              </div>
                              <div className="text-xs text-cream/40">{r.sub}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                    {query.length >= 2 && results.length === 0 && (
                      <div className="mt-2 border-t border-white/[0.06] pt-4 pb-2 text-center text-sm text-cream/40">
                        No results found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu */}
            <div className="md:hidden flex items-center gap-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/composers', label: 'Composers' },
                { to: '/recommendations', label: 'Recs' },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    currentPath === link.to
                      ? 'text-gold bg-gold/10'
                      : 'text-cream/60'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center">
              <Music className="w-4 h-4 text-gold" />
            </div>
            <span className="font-serif text-lg font-bold text-cream">Classica</span>
          </div>
          <p className="text-cream/30 text-sm">
            A curated guide to the finest classical music recordings.
          </p>
          <p className="text-cream/20 text-xs">
            © 2026 Classica · Built for music lovers
          </p>
        </div>
      </div>
    </footer>
  )
}
