import { useEffect, useMemo, useRef, useState } from 'react'
import { FaRegPaperPlane, FaRobot } from 'react-icons/fa'
import { HiOutlineX } from 'react-icons/hi'
import {
  achievements,
  certifications,
  education,
  experience,
  personalInfo,
  projects,
  skills,
  getSummary,
} from '../data/portfolioData'

const suggestionChips = [
  'What backend technologies does Shoaib use?',
  'Tell me about his recent impact at HowNow',
  'Which projects are relevant for payments systems?',
  'What AI tools and AI skills does he use?',
  'How can I contact him for an interview?',
]

const CHAT_REQUEST_TIMEOUT_MS = 20000

const tokenize = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 2)

const buildKnowledgeBase = () => {
  const knowledge = []

  knowledge.push({
    id: 'summary',
    content: `${personalInfo.name} is a ${personalInfo.role}. ${getSummary()}`,
    keywords: ['profile', 'summary', 'about', 'introduction', 'background'],
  })

  knowledge.push({
    id: 'contact',
    content: `You can reach ${personalInfo.name} at ${personalInfo.email} or ${personalInfo.phone}. LinkedIn: ${personalInfo.linkedin}. GitHub: ${personalInfo.github}.`,
    keywords: ['contact', 'email', 'phone', 'linkedin', 'github', 'interview', 'reach'],
  })

  Object.entries(skills).forEach(([category, items]) => {
    knowledge.push({
      id: `skills-${category}`,
      content: `${category} skills: ${items.join(', ')}.`,
      keywords: ['skills', 'technology', 'tech stack', category.toLowerCase(), ...items.map((item) => item.toLowerCase())],
    })
  })

  experience.forEach((item) => {
    knowledge.push({
      id: `experience-${item.company}`,
      content: `${item.title} at ${item.company} (${item.period}, ${item.location}). Key achievements: ${item.highlights.join('; ')}.`,
      keywords: [
        'experience',
        'work',
        item.company.toLowerCase(),
        item.title.toLowerCase(),
        ...item.highlights.flatMap((line) => tokenize(line)),
      ],
    })
  })

  projects.forEach((item) => {
    knowledge.push({
      id: `project-${item.title}`,
      content: `${item.title}: ${item.description} Impact: ${item.impact || 'Impact details can be discussed in interview.'} Tech: ${item.tech.join(', ')}.`,
      keywords: ['project', 'portfolio', item.title.toLowerCase(), ...item.tech.map((tech) => tech.toLowerCase())],
    })
  })

  knowledge.push({
    id: 'education',
    content: `Education: ${education.map((item) => `${item.degree} from ${item.institution} (${item.period})`).join('; ')}.`,
    keywords: ['education', 'degree', 'college', 'university'],
  })

  knowledge.push({
    id: 'certifications',
    content: `Certifications: ${certifications.map((item) => `${item.title} (${item.year})`).join('; ')}.`,
    keywords: ['certification', 'course', 'training', 'system design', 'react', 'dsa'],
  })

  knowledge.push({
    id: 'achievements',
    content: `Highlights: ${achievements.map((item) => item.text).join('; ')}.`,
    keywords: ['achievement', 'impact', 'result', 'performance', 'seo', 'cost', 'optimization'],
  })

  return knowledge
}

const buildProfileContext = () => {
  const allSkills = Object.entries(skills)
    .map(([category, items]) => `${category}: ${items.join(', ')}`)
    .join('\n')

  const allExperience = experience
    .map(
      (item) =>
        `${item.title} at ${item.company} (${item.period}, ${item.location})\n- ${item.highlights.join('\n- ')}`
    )
    .join('\n\n')

  const allProjects = projects
    .map(
      (item) =>
        `${item.title}\nType: ${item.type}\nDescription: ${item.description}\nImpact: ${
          item.impact || 'Not explicitly listed'
        }\nTech: ${item.tech.join(', ')}`
    )
    .join('\n\n')

  const allEducation = education
    .map((item) => `${item.degree} - ${item.institution} (${item.period})`)
    .join('\n')

  const allCertifications = certifications
    .map((item) => `${item.title} (${item.year}) by ${item.instructor}`)
    .join('\n')

  const allAchievements = achievements.map((item) => item.text).join('\n- ')

  return [
    `Candidate Name: ${personalInfo.name}`,
    `Role: ${personalInfo.role}`,
    `Tagline: ${personalInfo.tagline}`,
    `Summary: ${getSummary()}`,
    '',
    'Skills:',
    allSkills,
    '',
    'Experience:',
    allExperience,
    '',
    'Projects:',
    allProjects,
    '',
    'Education:',
    allEducation,
    '',
    'Certifications:',
    allCertifications,
    '',
    'Achievements:',
    `- ${allAchievements}`,
    '',
    `Contact: Email ${personalInfo.email}, Phone ${personalInfo.phone}, LinkedIn ${personalInfo.linkedin}, GitHub ${personalInfo.github}`,
  ].join('\n')
}

const getBotResponse = (query, knowledgeBase) => {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return 'Please ask a question about Shoaib’s profile.'

  const queryTokens = tokenize(normalizedQuery)
  const scoredMatches = knowledgeBase
    .map((entry) => {
      let score = 0

      entry.keywords.forEach((keyword) => {
        if (normalizedQuery.includes(keyword)) score += 4
      })

      queryTokens.forEach((token) => {
        if (entry.content.toLowerCase().includes(token)) score += 1
      })

      return { ...entry, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)

  if (!scoredMatches.length) {
    return `I can answer only from ${personalInfo.name}'s portfolio details. Try asking about experience, skills, projects, achievements, education, or contact info.`
  }

  const topMatches = scoredMatches.slice(0, 2).map((entry) => entry.content)
  return topMatches.join('\n\n')
}

export default function RecruiterChatbot() {
  const knowledgeBase = useMemo(() => buildKnowledgeBase(), [])
  const profileContext = useMemo(() => buildProfileContext(), [])
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hi! I am ${personalInfo.name}'s profile assistant. Ask me anything about skills, work experience, projects, achievements, or contact details.`,
    },
  ])
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages, isOpen])

  const askQuestion = async (question) => {
    const trimmedQuestion = question.trim()
    if (!trimmedQuestion || isLoading) return

    const userMessage = { sender: 'user', text: trimmedQuestion }
    const recentConversation = messages
      .slice(-6)
      .map((message) => `${message.sender === 'bot' ? 'assistant' : 'user'}: ${message.text}`)
      .join('\n')

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    const controller = new AbortController()
    const timeoutTimer = setTimeout(() => controller.abort(), CHAT_REQUEST_TIMEOUT_MS)

    try {
      let replyText = ''
      const apiResponse = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmedQuestion,
          profileContext,
          conversation: recentConversation,
        }),
        signal: controller.signal,
      })

      if (apiResponse.ok) {
        const data = await apiResponse.json()
        replyText = data?.reply?.trim()
      } else {
        let payload = null
        try {
          payload = await apiResponse.json()
        } catch {
          payload = null
        }
        const error = new Error(payload?.error || `Server AI request failed (${apiResponse.status})`)
        error.reason = payload?.reason || null
        throw error
      }

      if (!replyText) {
        replyText = getBotResponse(trimmedQuestion, knowledgeBase)
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: replyText }])
    } catch (error) {
      const reason = error?.name === 'AbortError' ? 'timeout' : error?.reason || null
      const fallbackReplyPrefix =
        reason === 'quota'
          ? 'AI is temporarily rate-limited or out of free quota, so I switched to profile-based mode.'
          : reason === 'invalid_api_key'
          ? 'The AI service’s API key is invalid or expired, so I switched to profile-based mode.'
          : reason === 'model_not_found'
          ? 'AI model configuration looks invalid, so I switched to profile-based mode.'
          : reason === 'missing_key'
          ? 'AI is not configured on the server yet, so I switched to profile-based mode.'
          : reason === 'timeout'
          ? 'AI took too long to respond, so I switched to profile-based mode.'
          : null

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: fallbackReplyPrefix
            ? `${fallbackReplyPrefix}\n\n${getBotResponse(trimmedQuestion, knowledgeBase)}`
            : getBotResponse(trimmedQuestion, knowledgeBase),
        },
      ])
    } finally {
      clearTimeout(timeoutTimer)
      setIsLoading(false)
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!inputValue.trim()) return
    askQuestion(inputValue)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="w-[min(92vw,24rem)] h-[min(80vh,32rem)] rounded-2xl border border-accent/30 shadow-2xl shadow-black/60 flex flex-col overflow-hidden mb-3 bg-navy-950">
          <div className="px-4 py-3 border-b border-accent/20 bg-gradient-to-r from-navy-900 to-navy-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FaRobot className="text-accent" />
              <div>
                <p className="text-sm font-semibold text-slate-100">AI Recruiter Chat</p>
                <p className="text-xs text-slate-400">Profile-grounded assistant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close recruiter chatbot"
            >
              <HiOutlineX size={18} />
            </button>
          </div>

          <div ref={bodyRef} className="flex-1 px-3 py-3 overflow-y-auto space-y-2 bg-navy-950">
            {messages.map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`max-w-[90%] rounded-xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                  message.sender === 'bot'
                    ? 'bg-slate-800/90 border border-slate-700 text-slate-200 mr-auto'
                    : 'bg-gradient-to-r from-accent/90 to-purple/90 text-white ml-auto'
                }`}
              >
                {message.text}
              </div>
            ))}
            {isLoading && (
              <div className="max-w-[90%] rounded-xl px-3 py-2 text-sm leading-relaxed bg-slate-800/90 border border-slate-700 text-slate-300 mr-auto">
                Thinking...
              </div>
            )}
          </div>

          <div className="px-3 pt-2 pb-3 border-t border-accent/20 bg-navy-900">
            <div className="flex gap-2 flex-wrap mb-2">
              {suggestionChips.slice(0, 3).map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => askQuestion(chip)}
                  disabled={isLoading}
                  className="text-xs px-2 py-1 rounded-full border border-slate-600 text-slate-300 hover:border-accent/50 hover:text-white transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Ask about experience, skills, projects..."
                disabled={isLoading}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-accent/60 text-slate-100 placeholder:text-slate-500 outline-none"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="p-2.5 rounded-xl bg-gradient-to-r from-accent to-purple text-white hover:opacity-90 transition-opacity"
                aria-label="Send message"
              >
                <FaRegPaperPlane size={14} />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-accent to-purple text-white font-medium shadow-lg shadow-accent/30 hover:opacity-90 transition-opacity"
        aria-label="Toggle recruiter chatbot"
      >
        <FaRobot />
        <span>Ask Recruiter Bot</span>
      </button>
    </div>
  )
}
