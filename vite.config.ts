import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/public/img/**', '**/public/**/*.webp', '**/public/**/*.mp4'],
      usePolling: true,
      interval: 1000,
    },
  },
})
