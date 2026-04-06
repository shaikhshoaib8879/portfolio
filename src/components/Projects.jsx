import { motion } from 'framer-motion'
import { projects } from '../data/portfolioData'
import { HiExternalLink, HiBriefcase, HiCode } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import { SectionHeading } from './About'

export default function Projects() {
  const freelance = projects.filter((p) => p.type === 'freelance')
  const personal = projects.filter((p) => p.type === 'personal')

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <SectionHeading title="Projects" subtitle="// what i've built" />

        {/* Freelance / Client Work */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-gradient-to-br from-accent to-purple">
              <HiBriefcase className="text-white" size={18} />
            </div>
            <h3 className="text-lg font-bold text-white">
              Freelance & Client Work
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-accent/20 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {freelance.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                viewport={{ once: true, margin: '-50px' }}
                className="group relative"
              >
                <div className="glass rounded-2xl p-7 h-full flex flex-col relative overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 hover:-translate-y-2">
                  {/* Gradient top accent — thicker for freelance */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent to-purple opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Hover glow */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br from-accent/20 to-purple/20 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 text-[10px] font-bold font-mono uppercase tracking-wider rounded-md bg-accent/10 text-accent border border-accent/20">
                          Client Project
                        </span>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-500 hover:text-accent hover:bg-accent/10 transition-all duration-300"
                        >
                          <FaGithub size={16} />
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-500 hover:text-accent hover:bg-accent/10 transition-all duration-300"
                        >
                          <HiExternalLink size={16} />
                        </a>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>

                    {/* Client name */}
                    {project.client && (
                      <p className="text-accent/70 text-sm font-medium mb-4">
                        {project.client}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                      {project.description}
                    </p>

                    {/* Impact callout */}
                    {project.impact && (
                      <div className="mb-5 px-4 py-3 rounded-xl bg-accent/5 border border-accent/10">
                        <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">
                          Impact
                        </p>
                        <p className="text-sm text-accent-light font-medium">
                          {project.impact}
                        </p>
                      </div>
                    )}

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono text-slate-500 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Personal Projects */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-slate-700/50 border border-slate-600/50">
              <HiCode className="text-slate-400" size={18} />
            </div>
            <h3 className="text-lg font-bold text-slate-300">
              Personal Projects
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-700/50 to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {personal.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="group relative"
              >
                <div className="glass rounded-2xl p-6 h-full flex flex-col relative overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 hover:-translate-y-2">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-slate-600 to-slate-700 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 text-[10px] font-bold font-mono uppercase tracking-wider rounded-md bg-slate-700/50 text-slate-500 border border-slate-700">
                        Personal
                      </span>
                      <div className="flex gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-500 hover:text-accent hover:bg-accent/10 transition-all duration-300"
                        >
                          <FaGithub size={16} />
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-500 hover:text-accent hover:bg-accent/10 transition-all duration-300"
                        >
                          <HiExternalLink size={16} />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono text-slate-500 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
