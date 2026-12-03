import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  // Relative URLs let the built files be served from any folder.
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'app/javascript'),
    },
  },
  build: {
    chunkSizeWarningLimit: 4000,
  },
})
