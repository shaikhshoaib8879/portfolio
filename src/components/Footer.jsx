import { personalInfo } from '../data/portfolioData'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { HiMail, HiHeart } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="relative py-10 px-4">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-sm gradient-text font-semibold">
              {personalInfo.name}
            </span>
            <p className="text-slate-600 text-xs flex items-center gap-1">
              Built with <HiHeart className="text-red-500" size={12} /> using React & Tailwind CSS
            </p>
          </div>

          <p className="text-slate-600 text-xs font-mono">
            &copy; {new Date().getFullYear()}
          </p>

          <div className="flex items-center gap-3">
            {[
              { icon: FaGithub, href: personalInfo.github },
              { icon: FaLinkedinIn, href: personalInfo.linkedin },
              { icon: HiMail, href: `mailto:${personalInfo.email}` },
            ].map((social, idx) => {
              const Icon = social.icon
              return (
                <a
                  key={idx}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg text-slate-600 hover:text-accent hover:bg-accent/10 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
