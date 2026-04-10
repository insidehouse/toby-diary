import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'

export default defineConfig({
  site: 'https://toby250215.vercel.app',
  output: 'static',
  adapter: vercel(),
})
