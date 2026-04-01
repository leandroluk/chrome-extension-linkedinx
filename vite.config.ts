import {crx} from '@crxjs/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import {defineConfig} from 'vite'
import manifest from './manifest.config'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    crx({manifest}),
  ],
  resolve: {alias: {'@': path.resolve(__dirname, 'src')}},
  build: {
    rolldownOptions: {
      onwarn(warning, warn) {
        if (
          warning.message.includes('rollupOptions') ||
          warning.message.includes('Unknown input options')
        ) {
          return
        }
        warn(warning)
      },
    },
  },
})