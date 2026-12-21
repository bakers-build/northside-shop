import { defineConfig } from 'astro/config'

export default defineConfig({
  // Lets a Cloudflare quick tunnel (bakers preview links) reach `astro preview`.
  vite: { preview: { allowedHosts: ['.trycloudflare.com'] } },
})
