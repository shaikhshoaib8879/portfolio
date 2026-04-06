import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { personalInfo, emailjsConfig } from '../data/portfolioData'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { SectionHeading } from './About'

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setStatus(null)

    emailjs
      .sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      )
      .then(() => {
        setStatus('success')
        formRef.current.reset()
      })
      .catch(() => {
        setStatus('error')
      })
      .finally(() => {
        setSending(false)
      })
  }

  const contactItems = [
    {
      icon: HiMail,
      label: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: HiPhone,
      label: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: HiLocationMarker,
      label: 'Mumbai, India',
      href: null,
    },
  ]

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading title="Get In Touch" subtitle="// let's connect" />

        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-8"
          >
            <p className="text-slate-400 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>

            <div className="space-y-4">
              {contactItems.map((item, idx) => {
                const Icon = item.icon
                const inner = (
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-accent/10 to-purple/10 border border-accent/20 group-hover:border-accent/40 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-accent/10">
                      <Icon className="text-accent" size={18} />
                    </div>
                    <span className="text-slate-400 group-hover:text-white transition-colors text-sm">
                      {item.label}
                    </span>
                  </div>
                )
                return item.href ? (
                  <a key={idx} href={item.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={idx}>{inner}</div>
                )
              })}
            </div>

            <div className="flex gap-3 pt-4">
              {[
                { icon: FaGithub, href: personalInfo.github },
                { icon: FaLinkedinIn, href: personalInfo.linkedin },
              ].map((social, idx) => {
                const Icon = social.icon
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 glass rounded-xl border border-slate-800 text-slate-400 hover:text-accent hover:border-accent/30 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-3 glass rounded-2xl p-8 space-y-5 relative overflow-hidden"
          >
            {/* Form glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/10 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple/10 rounded-full blur-[80px]" />

            <div className="relative z-10 space-y-5">
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent/50 focus:shadow-lg focus:shadow-accent/5 transition-all duration-300"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  name="from_email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent/50 focus:shadow-lg focus:shadow-accent/5 transition-all duration-300"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2 block">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent/50 focus:shadow-lg focus:shadow-accent/5 transition-all duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="group relative w-full py-3.5 rounded-xl font-semibold text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-accent to-purple" />
                <span className="absolute inset-0 bg-gradient-to-r from-accent to-purple opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
                <span className="relative">
                  {sending ? 'Sending...' : 'Send Message'}
                </span>
              </button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-400 text-sm text-center font-medium"
                >
                  Message sent successfully! I'll get back to you soon.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center font-medium"
                >
                  Something went wrong. Please try again or email me directly.
                </motion.p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
