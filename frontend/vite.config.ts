import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['API_TARGET', 'RFP_UI_PORT'])
  return {
    plugins: [vue()],
    server: {
      host: '127.0.0.1',
      port: Number(env.RFP_UI_PORT || 5173),
      strictPort: true,
      proxy: {
        '/api': {
          target: env.API_TARGET || 'http://127.0.0.1:8080',
          changeOrigin: true,
          rewrite: path => path.slice('/api'.length),
        },
      },
    },
  }
})
