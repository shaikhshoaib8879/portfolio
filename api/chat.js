const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash'
const MODEL_FALLBACKS = ['gemini-1.5-flash', 'gemini-1.5-flash-latest']

const listGenerateContentModels = async (apiKey) => {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
  )
  if (!response.ok) return []

  const data = await response.json()
  return (data.models || [])
    .filter((model) =>
      (model.supportedGenerationMethods || []).includes('generateContent')
    )
    .map((model) => (model.name || '').replace('models/', ''))
    .filter(Boolean)
}

const readQuestion = (body) => {
  if (!body) return ''
  if (typeof body === 'string') return body
  return body.question || ''
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY on server.' })
  }

  try {
    const question = readQuestion(req.body)?.trim()
    const profileContext = req.body?.profileContext || ''
    const conversation = req.body?.conversation || ''

    if (!question) {
      return res.status(400).json({ error: 'Question is required.' })
    }

    const prompt = `You are an AI recruiter assistant on a portfolio website.
Answer only using the profile context below.
If the answer is not in context, say that clearly and ask the recruiter to contact the candidate for additional details.
Keep output concise, factual, and recruiter-friendly.

PROFILE CONTEXT:
${profileContext}

CONVERSATION HISTORY:
${conversation}

RECRUITER QUESTION:
${question}`

    let modelCandidates = [
      DEFAULT_MODEL,
      ...MODEL_FALLBACKS.filter((model) => model !== DEFAULT_MODEL),
    ]
    let lastErrorStatus = 502
    let lastErrorDetails = 'No response from AI provider.'
    let reply = ''

    for (const model of modelCandidates) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: prompt }],
              },
            ],
          }),
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        lastErrorStatus = response.status
        lastErrorDetails = errorText

        // Retry with fallback models only for not-found model errors.
        if (response.status === 404) continue
        return res.status(502).json({
          error: 'AI provider request failed.',
          details: errorText,
          providerStatus: response.status,
          model,
        })
      }

      const data = await response.json()
      reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || ''
      if (reply) break
    }

    if (!reply && lastErrorStatus === 404) {
      const availableModels = await listGenerateContentModels(apiKey)
      for (const model of availableModels) {
        if (modelCandidates.includes(model)) continue

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: prompt }],
                },
              ],
            }),
          }
        )

        if (!response.ok) {
          const errorText = await response.text()
          lastErrorStatus = response.status
          lastErrorDetails = errorText
          continue
        }

        const data = await response.json()
        reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || ''
        if (reply) break
      }
      modelCandidates = [...modelCandidates, ...availableModels]
    }

    if (!reply) {
      return res.status(502).json({
        error: 'AI provider returned empty output.',
        details: lastErrorDetails,
        providerStatus: lastErrorStatus,
        attemptedModels: modelCandidates,
      })
    }

    return res.status(200).json({ reply })
  } catch (error) {
    return res.status(500).json({
      error: 'Unexpected server error.',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}
