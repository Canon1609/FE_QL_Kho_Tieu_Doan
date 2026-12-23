import react from '@vitejs/plugin-react'
import { env } from 'node:process'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    // Host validation is for the server's hostname/IP, not client subnet.
    allowedHosts: ['localhost', '127.0.0.1'],
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: env.VITE_DEV_PROXY_TARGET || 'http://backend:5000',
        changeOrigin: true,
      },
    },
  },
})
