import { useState, useCallback } from 'react'
import { ChevronDown, Infinity, Menu, X } from 'lucide-react'

const BG_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_230229_7c9bc431-46cf-489a-948d-e8144d8eb5d4.mp4'

interface NavItem {
  label: string
  active?: boolean
  dropdown?: boolean
}

const navLinks: NavItem[] = [
  { label: 'Home', active: true },
  { label: 'Wellness', dropdown: true },
  { label: 'Routine' },
  { label: 'Our Team' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        src={BG_VIDEO}
        aria-hidden="true"
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none z-10" />

      {/* Navbar */}
      <header className="absolute top-0 left-0 right-0 z-20">
        <nav className="flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 lg:py-5">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 text-white font-medium text-base lg:text-lg shrink-0">
            <Infinity size={24} strokeWidth={1.5} />
            <span>Equilibrium</span>
          </a>

          {/* Desktop Nav Pill */}
          <div className="hidden lg:flex liquid-glass items-center gap-0.5 rounded-full px-1.5 py-1.5">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                className={`relative flex items-center gap-1 px-4 py-[7px] rounded-full text-[13px] font-medium tracking-wide transition-all duration-200 ease-out ${
                  link.active
                    ? 'bg-white/10 text-white'
                    : 'text-white/45 hover:text-white/80'
                }`}
              >
                {link.label}
                {link.dropdown && (
                  <ChevronDown
                    size={12}
                    strokeWidth={2.5}
                    className={`-ml-0.5 transition-colors duration-200 ${
                      link.active ? 'text-white/60' : 'text-white/30'
                    }`}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              className="px-5 py-2 rounded-full text-[13px] font-medium tracking-wide text-white/50 hover:text-white/90 transition-all duration-200 ease-out"
            >
              Log in
            </button>
            <div className="w-px h-4 bg-white/10 mx-0.5" />
            <button
              type="button"
              className="bg-white text-black text-[13px] font-semibold tracking-wide px-5 py-2.5 rounded-full shadow-[0_2px_16px_rgba(255,255,255,0.12)] hover:shadow-[0_2px_24px_rgba(255,255,255,0.22)] hover:bg-white/95 active:scale-[0.97] transition-all duration-200 ease-out"
            >
              Begin Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="lg:hidden liquid-glass text-white/80 p-2.5 rounded-full hover:text-white hover:bg-white/[0.04] transition-all duration-200 ease-out"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`absolute top-[72px] left-4 right-4 z-30 lg:hidden liquid-glass rounded-3xl p-5 flex flex-col gap-1 transition-all duration-300 ease-out ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {navLinks.map((link) => (
          <button
            key={link.label}
            type="button"
            onClick={closeMenu}
            className="flex items-center justify-between w-full px-4 py-3.5 rounded-2xl text-[13px] font-medium tracking-wide text-white/50 hover:text-white hover:bg-white/[0.06] transition-all duration-200 ease-out"
          >
            {link.label}
            {link.dropdown && <ChevronDown size={13} className="opacity-40" />}
          </button>
        ))}
        <div className="flex gap-2.5 mt-4 pt-4 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={closeMenu}
            className="flex-1 liquid-glass text-white/80 text-[13px] font-medium tracking-wide py-3 rounded-full hover:text-white hover:bg-white/[0.04] transition-all duration-200 ease-out"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={closeMenu}
            className="flex-1 bg-white text-black text-[13px] font-semibold tracking-wide py-3 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:bg-white/95 active:scale-[0.97] transition-all duration-200 ease-out"
          >
            Begin Now
          </button>
        </div>
      </div>

      {/* Hero Content */}
      <main className="absolute bottom-0 left-0 z-20 px-6 sm:px-10 lg:px-16 pb-12 sm:pb-16 lg:pb-20 max-w-3xl">
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.08] tracking-[-0.02em] mb-5">
          Live Better,
          <br />
          Feel Whole Every Day
        </h1>
        <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
          Take charge of how you feel with a companion built for your
          journey — build routines, follow your growth, and unlock tailored
          insights for a steadier, more vibrant life each day.
        </p>
        <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
          <button
            type="button"
            className="bg-white text-black text-[13px] sm:text-sm font-semibold tracking-wide px-7 sm:px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:bg-white/95 active:scale-[0.97] transition-all duration-200 ease-out"
          >
            Start Today
          </button>
          <button
            type="button"
            className="liquid-glass text-white/80 text-[13px] sm:text-sm font-medium tracking-wide px-7 sm:px-8 py-3.5 rounded-full hover:text-white hover:bg-white/[0.04] transition-all duration-200 ease-out"
          >
            Discover How
          </button>
        </div>
      </main>
    </div>
  )
}
