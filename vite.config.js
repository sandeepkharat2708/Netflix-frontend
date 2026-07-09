import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),        // Enables React JSX transform and Fast Refresh
    tailwindcss(),  // Enables Tailwind CSS processing via Vite plugin
  ],
  server: {
    port: 5173,     // Frontend dev server port
    proxy: {
      // Proxy API requests to backend during development
      // When React calls /api/*, Vite forwards it to localhost:5000
      // This avoids CORS issues during development
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
