import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Set base to '/<repo-name>/' if deploying to a project repo (not <username>.github.io)
export default defineConfig({
  base: '/jeffman-cv/',
  plugins: [react(), tailwindcss()],
})
