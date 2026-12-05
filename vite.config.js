import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* base 决定静态资源前缀：
   - 本地 / 根域名部署：'/'（默认，无需设置）
   - GitHub Pages 项目站点（https://<user>.github.io/<repo>/）：由 CI 注入 VITE_BASE=/<repo>/
   代码里所有 public 资源都通过 src/lib/base.js 的 asset() 拼接，避免手写绝对路径。 */
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5273,
    strictPort: false,
  },
})
