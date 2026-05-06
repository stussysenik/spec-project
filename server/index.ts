import { app } from './app'
import { getRuntimeConfig } from './env'

const config = getRuntimeConfig()

export default Bun.serve({
  port: config.port,
  fetch: app.fetch,
})
