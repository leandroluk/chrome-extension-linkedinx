import {crx} from '@crxjs/vite-plugin'
import tailwindcssPostcss from '@tailwindcss/postcss'
import react from '@vitejs/plugin-react'
import path from 'path'
import {defineConfig} from 'vite'
import manifest from './manifest.config'

export default defineConfig({
  css: {postcss: {plugins: [tailwindcssPostcss()]}},
  plugins: [react(), crx({manifest})],
  resolve: {alias: {'@': path.resolve(__dirname, 'src')}},
  build: {
    rolldownOptions: {
      onwarn(warning, warn) {
        if (warning.message.includes('rollupOptions') || warning.message.includes('Unknown input options')) {
          return warn(warning)
        }
      }
    }
  }
})