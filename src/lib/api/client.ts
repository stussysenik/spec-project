import { hc } from 'hono/client'
import type { AppType } from '@server/app'
import type { RuntimeMeta } from '@/lib/types'

function resolveApiBase() {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL
  }

  return typeof window === 'undefined' ? 'http://127.0.0.1:8787' : window.location.origin
}

const client = hc<AppType>(resolveApiBase())

export async function fetchRuntimeMeta() {
  const response = await client.api.meta.$get()
  if (!response.ok) {
    throw new Error('Unable to load runtime metadata')
  }

  return (await response.json()) as RuntimeMeta
}
