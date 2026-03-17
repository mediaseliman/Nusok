import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // استدعاء إضافة Tailwind v4

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // تشغيل Tailwind كإضافة داخل Vite
  ],
})