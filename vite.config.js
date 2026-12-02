import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE lets the deploy script build with the project-site path
// (e.g. /peter-parker-phone/) so deep links and 404.html resolve assets anywhere.
// Locally it stays relative ('./') and works from any folder.
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
})
