import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        juegos: resolve(__dirname, 'juegos/index.html'),
        comparativas: resolve(__dirname, 'comparativas/index.html'),
        guias: resolve(__dirname, 'guias/index.html'),
        foro: resolve(__dirname, 'foro/index.html'),
        avisoLegal: resolve(__dirname, 'aviso-legal/index.html'),
        privacidad: resolve(__dirname, 'politica-privacidad/index.html'),
        cookies: resolve(__dirname, 'politica-cookies/index.html'),
      },
    },
  },
})
