import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'
import RecruiterChatbot from './components/RecruiterChatbot'
import { handleInitialRoute, sections } from './utils/navigation'

function App() {
  useEffect(() => {
    handleInitialRoute()

    const onPopState = () => {
      const path = window.location.pathname.replace('/', '')
      if (path && sections.includes(path)) {
        const el = document.getElementById(path)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return (
    <div className="min-h-screen bg-navy-950 relative">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Achievements />
      <Certifications />
      <Contact />
      <Footer />
      <RecruiterChatbot />
    </div>
  )
}

export default App
