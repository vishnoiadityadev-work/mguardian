import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Keep the standalone build portable between a domain root and a subfolder.
  base: process.env.VITE_FORM_BASE_PATH || './',
  server: {
    port: 5174,
  },
})
