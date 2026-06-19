import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/sa-cal-st/',
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})