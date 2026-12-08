import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Repo: https://github.com/At1lla96/Portofolio  ->  https://at1lla96.github.io/Portofolio/
// If the repo is renamed, or a custom domain / <user>.github.io repo is used, set VITE_BASE=/ at build time.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VITE_BASE ?? '/Portofolio/',
  build: {
    sourcemap: false,
    target: 'es2020',
  },
})
