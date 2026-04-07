import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { personalInfo } from '../data/portfolioData'
import { sections, scrollToSection, scrollToTop } from '../utils/navigation'

const navLinks = sections.map((s) => ({
  label: s.charAt(0).toUpperCase() + s.slice(1),
  section: s,
}))

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i])
          window.history.replaceState(null, '', `/${sections[i]}`)
          return
        }
      }
      setActiveSection('')
      if (window.scrollY < 100) {
        window.history.replaceState(null, '', '/')
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (e, section) => {
    e.preventDefault()
    setIsOpen(false)
    // Delay scroll until menu close animation completes so layout shift doesn't cancel scroll
    setTimeout(() => {
      scrollToSection(section)
    }, 150)
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    scrollToTop()
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-2xl shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" onClick={handleLogoClick} className="relative group">
            <span className="text-xl font-bold gradient-text">
              {personalInfo.name.split(' ')[0]}
            </span>
            <span className="text-slate-500 text-xl font-bold">.</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-purple group-hover:w-full transition-all duration-300" />
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.section}
                href={`/${link.section}`}
                onClick={(e) => handleNav(e, link.section)}
                className="relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group"
              >
                <span
                  className={
                    activeSection === link.section
                      ? 'gradient-text'
                      : 'text-slate-400 group-hover:text-white'
                  }
                >
                  {link.label}
                </span>
                {activeSection === link.section && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white/5 rounded-lg"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </div>

      {/* Gradient bottom line when scrolled */}
      {scrolled && (
        <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-navy-950 border-t border-slate-800"
          >
            <div className="px-4 py-3 space-y-1 relative z-50">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.section}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => handleNav(e, link.section)}
                  className={`block w-full text-left py-3 px-4 text-base font-medium rounded-lg transition-all ${
                    activeSection === link.section
                      ? 'gradient-text bg-white/5'
                      : 'text-slate-400 hover:text-white hover:bg-white/5 active:bg-white/10'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
