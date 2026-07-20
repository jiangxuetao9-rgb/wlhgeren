import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standard Vite config for Vercel / production deployment
export default defineConfig({
  plugins: [react()],
  base: '/',
})
