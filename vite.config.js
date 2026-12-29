import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'VITE_')

  // `npm run dev` always shows the full site. Builds show the "update in
  // progress" page unless VITE_SHOW_FULL_SITE=true.
  const showFullSite = command === 'serve' || env.VITE_SHOW_FULL_SITE === 'true'

  return {
    plugins: [react(), tailwindcss()],
    define: { __SHOW_FULL_SITE__: JSON.stringify(showFullSite) },
  }
})
