import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/static/',   // 👈 ensures assets load from Django's /static/ URL
  build: {
    outDir: 'dist',   // 👈 build output folder
    assetsDir: 'assets',
    emptyOutDir: true
  }
})
