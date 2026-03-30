import {crx} from '@crxjs/vite-plugin'
import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'
import manifest from './manifest.config'

export default defineConfig({
  css: {
    postcss: {
      plugins: [require('@tailwindcss/postcss')()],
    },
  },
  plugins: [
    react(),
    crx({manifest}),
  ],
})