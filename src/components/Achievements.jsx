import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { achievements, getYearsOfExperience } from '../data/portfolioData'
import {
  HiLightningBolt,
  HiCloud,
  HiSearch,
  HiAcademicCap,
  HiStar,
  HiBriefcase,
  HiHeart,
  HiDatabase,
} from 'react-icons/hi'
import { SectionHeading } from './About'

const iconMap = {
  speed: HiLightningBolt,
  cloud: HiCloud,
  search: HiSearch,
  business: HiBriefcase,
  education: HiAcademicCap,
  trophy: HiStar,
  community: HiHeart,
  database: HiDatabase,
}

const iconGradients = {
  speed: 'from-amber-500 to-orange-500',
  cloud: 'from-blue-500 to-cyan-500',
  search: 'from-emerald-500 to-teal-500',
  business: 'from-indigo-500 to-violet-500',
  education: 'from-purple-500 to-pink-500',
  community: 'from-rose-500 to-pink-500',
  trophy: 'from-yellow-500 to-amber-500',
  database: 'from-teal-500 to-emerald-500',
}

// Animated counter for stats
function AnimatedStat({ value, suffix = '', label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let start = 0
    const duration = 2000
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, value])

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-bold gradient-text">
        {count}{suffix}
      </div>
      <div className="text-slate-500 text-sm mt-1">{label}</div>
    </div>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading title="Achievements" subtitle="// impact & milestones" />

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 mb-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <AnimatedStat value={getYearsOfExperience()} suffix="+" label="Years Experience" />
          <AnimatedStat value={77} suffix="x" label="Faster Response Time" />
          <AnimatedStat value={18} suffix="M" label="Records Backfilled" />
          <AnimatedStat value={25} suffix="%" label="AWS Cost Reduction" />
        </motion.div>

        {/* Achievement items */}
        <div className="space-y-4">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.icon] || HiStar
            const gradient = iconGradients[item.icon] || 'from-accent to-purple'
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '50px' }}
                className="group glass rounded-xl p-5 flex items-start gap-4 hover:shadow-lg hover:shadow-accent/5 transition-all duration-500 hover:-translate-x-1"
              >
                <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} bg-opacity-10 shrink-0`}>
                  <Icon className="text-white" size={22} />
                </div>
                <div>
                  <p className="text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
