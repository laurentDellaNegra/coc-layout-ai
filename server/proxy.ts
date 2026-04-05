import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { buildSystemPrompt } from '../src/ai/systemPrompt'

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// Simple rate limiting
const requestTimes: number[] = []
const RATE_LIMIT_WINDOW = 60_000
const RATE_LIMIT_MAX = 10

function checkRateLimit(): boolean {
  const now = Date.now()
  while (requestTimes.length > 0 && requestTimes[0] < now - RATE_LIMIT_WINDOW) {
    requestTimes.shift()
  }
  if (requestTimes.length >= RATE_LIMIT_MAX) return false
  requestTimes.push(now)
  return true
}

function getApiKey(clientKey?: string): string | null {
  return clientKey || process.env.ANTHROPIC_API_KEY || null
}

app.get('/api/status', (_req, res) => {
  res.json({ hasServerKey: !!process.env.ANTHROPIC_API_KEY })
})

app.post('/api/generate', async (req, res) => {
  const { prompt, thLevel, apiKey: clientKey } = req.body

  if (!prompt || !thLevel) {
    res.status(400).send('Missing prompt or thLevel')
    return
  }

  const apiKey = getApiKey(clientKey)
  if (!apiKey) {
    res.status(401).send('No API key configured')
    return
  }

  if (!checkRateLimit()) {
    res.status(429).send('Rate limit exceeded')
    return
  }

  const systemPrompt = buildSystemPrompt(thLevel)

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6-20250514',
        max_tokens: 8192,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }],
      }),
    })

    if (!response.ok) {
      const text = await response.text()
      res.status(response.status).send(text)
      return
    }

    const data = await response.json()
    const text = data.content?.[0]?.text

    if (!text) {
      res.status(500).send('Empty response from AI')
      return
    }

    // Extract JSON from response (may be wrapped in markdown code blocks)
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      res.status(500).send('Could not parse AI response as JSON array')
      return
    }

    const buildings = JSON.parse(jsonMatch[0])
    res.json(buildings)
  } catch (err) {
    console.error('API error:', err)
    res.status(500).send('Internal server error')
  }
})

app.listen(PORT, () => {
  console.log(`API proxy running on http://localhost:${PORT}`)
})
