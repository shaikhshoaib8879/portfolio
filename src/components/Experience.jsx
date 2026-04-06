import { motion } from 'framer-motion'
import { experience } from '../data/portfolioData'
import { SectionHeading } from './About'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading title="Experience" subtitle="// where i've worked" />

        <div className="relative">
          {/* Timeline line with gradient */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px">
            <div className="w-full h-full bg-gradient-to-b from-accent via-purple to-transparent" />
          </div>

          <div className="space-y-12">
            {experience.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true, margin: '-80px' }}
                className="relative pl-16 md:pl-24"
              >
                {/* Animated timeline dot */}
                <div className="absolute left-4 md:left-6 top-2">
                  <div className="w-5 h-5 rounded-full border-2 border-accent bg-navy-950 relative z-10">
                    <div className="absolute inset-1 rounded-full bg-accent animate-pulse" />
                  </div>
                </div>

                <div className="glass rounded-2xl p-6 md:p-8 group hover:shadow-xl hover:shadow-accent/5 transition-all duration-500 relative overflow-hidden">
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                          {job.title}
                        </h3>
                        <p className="text-lg">
                          <span className="gradient-text font-semibold">{job.company}</span>
                          <span className="text-slate-600 mx-2">/</span>
                          <span className="text-slate-500">{job.location}</span>
                        </p>
                      </div>
                      <span className="shrink-0 px-3 py-1 text-xs font-mono text-accent bg-accent/10 border border-accent/20 rounded-full">
                        {job.period}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {job.highlights.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                          viewport={{ once: true }}
                          className="text-slate-400 text-sm flex items-start gap-3 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent to-purple shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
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
