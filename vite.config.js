import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    // Send every request that starts with /api to the backend.
    // So in the code we can just write fetch("/api/auth/login").
    // Change the port here if the backend PORT in its .env changes.
    proxy: {
      '/api': 'http://localhost:2002',
    },
  },
})
