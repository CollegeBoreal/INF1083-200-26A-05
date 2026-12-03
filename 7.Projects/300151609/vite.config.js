import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createUsdaHandler } from './server/usda.js'

export default defineConfig(({ mode }) => {
  // USDA_API_KEY is read only on the server; it is not a VITE_ variable.
  const apiKey = loadEnv(mode, process.cwd(), '').USDA_API_KEY
  const api = createUsdaHandler({ apiKey })
  return {
    plugins: [react(), {
      name: 'usda-api',
      configureServer(server) { server.middlewares.use(api) },
      configurePreviewServer(server) { server.middlewares.use(api) },
    }],
    server: { host: '0.0.0.0', port: 5173, strictPort: true, allowedHosts: true },
    preview: { host: '0.0.0.0', allowedHosts: true },
  }
})
