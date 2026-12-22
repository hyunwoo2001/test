import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const local = {
  host: '127.0.0.1', strictPort: true,
  proxy: { '/api': { target: 'http://127.0.0.1:8080', changeOrigin: true } }
}
export default defineConfig({
  plugins: [react()],
  server: { ...local, port: 5173 },
  preview: { ...local, port: 4173 }
})
