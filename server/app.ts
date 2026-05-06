import { zValidator } from '@hono/zod-validator'
import { Hono } from 'hono'
import { z } from 'zod'
import { getRuntimeConfig } from './env'

const embedSchema = z.object({
  texts: z.array(z.string().min(1)).min(1).max(16),
  model: z.string().min(1).optional(),
})

const app = new Hono().basePath('/api')

app.get('/meta', (context) => {
  const config = getRuntimeConfig()

  return context.json({
    appName: 'Aether',
    serverTime: new Date().toISOString(),
    nimEnabled: config.nimApiKey.length > 0,
    nimModel: config.nimApiKey.length > 0 ? config.nimModel : null,
    nimBaseUrl: config.nimBaseUrl,
    localModelMode: 'worker-heuristic',
  })
})

app.post('/ai/embed', zValidator('json', embedSchema), async (context) => {
  const config = getRuntimeConfig()
  if (!config.nimApiKey) {
    return context.json({ error: 'NVIDIA_NIM_API_KEY is not configured.' }, 503)
  }

  const { texts, model } = context.req.valid('json')
  const upstream = await fetch(`${config.nimBaseUrl}/embeddings`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.nimApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model ?? config.nimModel,
      input: texts,
    }),
  })

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: {
      'Content-Type': 'application/json',
    },
  })
})

export type AppType = typeof app
export { app }
