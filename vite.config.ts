import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    // O antd sozinho passa de 500 kB minificado (≈180 kB gzip); o aviso padrão não ajuda aqui.
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        // Bibliotecas em arquivos separados: carregam em paralelo e ficam em cache entre deploys.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 2 },
            { name: 'antd', test: /node_modules[\\/](antd|@ant-design|@rc-component|stylis|@emotion)[\\/]/, priority: 1 },
          ],
        },
      },
    },
  },
})
