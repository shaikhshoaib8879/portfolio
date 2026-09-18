import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiArrowDown, HiDocumentDownload } from 'react-icons/hi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { personalInfo } from '../data/portfolioData'
import { scrollToSection } from '../utils/navigation'

function useTypingEffect(strings, typeSpeed = 80, deleteSpeed = 40, pauseTime = 2000) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = strings[index]
    let timeout

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setIndex((prev) => (prev + 1) % strings.length)
    } else {
      timeout = setTimeout(() => {
        setText(
          isDeleting
            ? current.substring(0, text.length - 1)
            : current.substring(0, text.length + 1)
        )
      }, isDeleting ? deleteSpeed : typeSpeed)
    }
    return () => clearTimeout(timeout)
  }, [text, index, isDeleting, strings, typeSpeed, deleteSpeed, pauseTime])

  return text
}

export default function Hero() {
  const typedText = useTypingEffect([
    'Backend Engineer',
    'AI Engineer',
    'API Architect',
    'Full Stack Developer',
    'System Designer',
  ])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px]" />

      <div className="text-center z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-accent/20"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-slate-300">Available for opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-medium text-slate-400 mb-4 h-12"
        >
          <span>{typedText}</span>
          <span className="typing-cursor" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-slate-500 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="/projects"
            onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}
            className="group relative px-8 py-3.5 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-accent to-purple" />
            <span className="absolute inset-0 bg-gradient-to-r from-accent to-purple opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
            <span className="relative">View Projects</span>
          </a>
          <a
            href="/contact"
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="px-8 py-3.5 rounded-xl font-semibold border border-slate-700 text-slate-300 hover:border-accent/50 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            Contact Me
          </a>
          <a
            href={personalInfo.resumeUrl}
            download
            className="flex items-center gap-2 px-6 py-3.5 text-slate-500 hover:text-accent transition-colors duration-300"
          >
            <HiDocumentDownload size={20} />
            Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass border border-slate-800 text-slate-400 hover:text-accent hover:border-accent/30 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass border border-slate-800 text-slate-400 hover:text-accent hover:border-accent/30 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
          >
            <FaLinkedinIn size={20} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="/about"
          onClick={(e) => { e.preventDefault(); scrollToSection('about') }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-slate-600 hover:text-accent transition-colors"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <HiArrowDown size={16} />
        </motion.a>
      </motion.div>
    </section>
  )
}
