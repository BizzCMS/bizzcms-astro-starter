// Static site: every page is built from BizzCMS content at build time.
// A BizzCMS webhook (Admin › Plugins › Webhooks) calls your host's build hook, so the site rebuilds after each publish.
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: process.env.SITE_URL || process.env.URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) || process.env.CF_PAGES_URL || 'http://localhost:4321',
  output: 'static',
  trailingSlash: 'ignore'
})
