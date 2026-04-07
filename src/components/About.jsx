import { motion } from 'framer-motion'
import { getSummary, skills } from '../data/portfolioData'

const categoryConfig = {
  Backend: {
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-500/5',
    border: 'border-emerald-500/20 hover:border-emerald-500/40',
    text: 'text-emerald-400',
    glow: 'hover:shadow-emerald-500/10',
  },
  Frontend: {
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-500/5',
    border: 'border-blue-500/20 hover:border-blue-500/40',
    text: 'text-blue-400',
    glow: 'hover:shadow-blue-500/10',
  },
  Databases: {
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-500/5',
    border: 'border-amber-500/20 hover:border-amber-500/40',
    text: 'text-amber-400',
    glow: 'hover:shadow-amber-500/10',
  },
  'Cloud & DevOps': {
    color: 'from-purple-500 to-pink-500',
    bg: 'bg-purple-500/5',
    border: 'border-purple-500/20 hover:border-purple-500/40',
    text: 'text-purple-400',
    glow: 'hover:shadow-purple-500/10',
  },
  'AI Tools': {
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-500/5',
    border: 'border-pink-500/20 hover:border-pink-500/40',
    text: 'text-pink-400',
    glow: 'hover:shadow-pink-500/10',
  },
  Practices: {
    color: 'from-cyan-500 to-blue-500',
    bg: 'bg-cyan-500/5',
    border: 'border-cyan-500/20 hover:border-cyan-500/40',
    text: 'text-cyan-400',
    glow: 'hover:shadow-cyan-500/10',
  },
}

const fallback = {
  color: 'from-slate-500 to-slate-400',
  bg: 'bg-slate-500/5',
  border: 'border-slate-500/20',
  text: 'text-slate-400',
  glow: '',
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-16">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-accent font-mono text-sm mb-2 tracking-wider"
      >
        {subtitle}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl sm:text-4xl font-bold text-white"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="h-1 bg-gradient-to-r from-accent to-purple rounded mt-4"
      />
    </div>
  )
}

export { SectionHeading }

export default function About() {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Me" subtitle="// who i am" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 mb-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px]" />
          <p className="text-slate-400 text-lg leading-relaxed relative z-10">
            {getSummary()}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], idx) => {
            const config = categoryConfig[category] || fallback
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className={`glass rounded-2xl p-6 group hover:shadow-xl ${config.glow} transition-all duration-500`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${config.color}`} />
                  <h3 className={`text-sm font-bold uppercase tracking-wider ${config.text}`}>
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 text-sm rounded-lg border ${config.bg} ${config.border} ${config.text} transition-all duration-300 hover:shadow-lg ${config.glow}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
