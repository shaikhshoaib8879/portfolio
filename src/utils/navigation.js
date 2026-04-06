export const sections = ['about', 'experience', 'projects', 'achievements', 'contact']

export function scrollToSection(section) {
  const el = document.getElementById(section)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
    window.history.pushState(null, '', `/${section}`)
  }
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  window.history.pushState(null, '', '/')
}

/**
 * On initial load, check if the URL path matches a section and scroll to it.
 */
export function handleInitialRoute() {
  const path = window.location.pathname.replace('/', '')
  if (path && sections.includes(path)) {
    setTimeout(() => {
      const el = document.getElementById(path)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }
}
