import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const parseJsonBody = async (req) => {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw) return {}
  return JSON.parse(raw)
}

const sendJson = (res, status, payload) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

const GEMINI_TIMEOUT_MS = 15000
const MAX_DISCOVERED_MODEL_ATTEMPTS = 4

const fetchWithTimeout = async (url, options, timeoutMs = GEMINI_TIMEOUT_MS) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

const classifyFailureReason = (status, details) => {
  if (status === 429) return 'quota'
  if (status === 400 && /api key not valid|api_key_invalid/i.test(details || '')) {
    return 'invalid_api_key'
  }
  if (status === 404) return 'model_not_found'
  return 'provider_error'
}

const requestGemini = async ({ apiKey, model, prompt }) => {
  try {
    const response = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
        }),
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      return {
        ok: false,
        status: response.status,
        details: errorText,
        reason: classifyFailureReason(response.status, errorText),
      }
    }

    const data = await response.json()
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
    if (!reply) {
      return {
        ok: false,
        status: 502,
        details: 'AI provider returned empty output.',
        reason: 'provider_error',
      }
    }
    return { ok: true, reply }
  } catch (error) {
    if (error?.name === 'AbortError') {
      return {
        ok: false,
        status: 504,
        details: `Timed out after ${GEMINI_TIMEOUT_MS}ms`,
        reason: 'timeout',
      }
    }
    return {
      ok: false,
      status: 502,
      details: error instanceof Error ? error.message : 'Unknown fetch error',
      reason: 'provider_error',
    }
  }
}

const listGenerateContentModels = async (apiKey) => {
  try {
    const response = await fetchWithTimeout(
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
  } catch {
    return []
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const defaultModel = env.GEMINI_MODEL || 'gemini-2.5-flash'
  const modelFallbacks = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest']

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'local-chat-api',
        configureServer(server) {
          server.middlewares.use('/api/chat', async (req, res) => {
            if (req.method !== 'POST') {
              return sendJson(res, 405, { error: 'Method not allowed' })
            }

            const apiKey = env.GEMINI_API_KEY
            if (!apiKey) {
              return sendJson(res, 500, {
                error: 'Missing GEMINI_API_KEY on server.',
                reason: 'missing_key',
              })
            }

            try {
              const body = await parseJsonBody(req)
              const question = (body?.question || '').trim()
              const profileContext = body?.profileContext || ''
              const conversation = body?.conversation || ''
              if (!question) {
                return sendJson(res, 400, { error: 'Question is required.' })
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

              let candidates = [
                defaultModel,
                ...modelFallbacks.filter((model) => model !== defaultModel),
              ]

              let lastError = {
                status: 502,
                details: 'No response from AI provider.',
                reason: 'provider_error',
              }
              for (const model of candidates) {
                const result = await requestGemini({ apiKey, model, prompt })
                if (result.ok) return sendJson(res, 200, { reply: result.reply })

                lastError = {
                  status: result.status,
                  details: result.details,
                  reason: result.reason,
                  model,
                }
                // Only keep trying fallback models for "model not found" — any
                // other failure (quota, bad key, timeout) is the same for every model.
                if (result.reason !== 'model_not_found') break
              }

              if (lastError.reason === 'model_not_found') {
                const availableModels = (await listGenerateContentModels(apiKey))
                  .filter((model) => !candidates.includes(model))
                  .slice(0, MAX_DISCOVERED_MODEL_ATTEMPTS)

                for (const model of availableModels) {
                  const result = await requestGemini({ apiKey, model, prompt })
                  if (result.ok) return sendJson(res, 200, { reply: result.reply })
                  lastError = {
                    status: result.status,
                    details: result.details,
                    reason: result.reason,
                    model,
                  }
                }
                candidates = [...candidates, ...availableModels]
              }

              return sendJson(res, 502, {
                error: 'AI provider request failed.',
                details: lastError.details,
                providerStatus: lastError.status,
                model: lastError.model,
                attemptedModels: candidates,
                reason: lastError.reason,
              })
            } catch (error) {
              return sendJson(res, 500, {
                error: 'Unexpected server error.',
                details: error instanceof Error ? error.message : 'Unknown error',
                reason: 'server_error',
              })
            }
          })
        },
      },
    ],
  }
})
