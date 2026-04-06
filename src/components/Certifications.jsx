import { motion } from 'framer-motion'
import { certifications, education } from '../data/portfolioData'
import { HiAcademicCap, HiBadgeCheck } from 'react-icons/hi'
import { SectionHeading } from './About'

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 relative">
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading title="Education & Certifications" subtitle="// learning path" />

        {/* Education */}
        <div className="mb-14">
          <h3 className="text-xs font-bold text-slate-600 uppercase tracking-[0.2em] mb-6">
            Education
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="group glass rounded-2xl p-6 relative overflow-hidden hover:shadow-xl hover:shadow-purple/5 transition-all duration-500"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple to-accent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-purple/10 border border-purple/20 shrink-0">
                    <HiAcademicCap className="text-purple-light" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{edu.degree}</h4>
                    <p className="text-slate-400 mt-0.5">{edu.institution}</p>
                    <span className="inline-block mt-2 text-xs font-mono text-purple-light bg-purple/10 px-2.5 py-1 rounded-md border border-purple/20">
                      {edu.period}
                    </span>
                    {edu.grade && (
                      <span className="inline-block mt-2 ml-2 text-xs font-mono text-accent bg-accent/10 px-2.5 py-1 rounded-md border border-accent/20">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-xs font-bold text-slate-600 uppercase tracking-[0.2em] mb-6">
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group glass rounded-2xl p-6 text-center relative overflow-hidden hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent/20 to-purple/20 border border-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <HiBadgeCheck className="text-accent" size={28} />
                  </div>
                  <h4 className="text-white font-bold mb-1">{cert.title}</h4>
                  <p className="text-slate-500 text-sm mb-3">{cert.instructor}</p>
                  <span className="text-xs font-mono gradient-text font-semibold">
                    {cert.year}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
