// client/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // ตั้งค่า Proxy เพื่อให้เรียก /api ไปยัง Backend Server (localhost:5000)
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});