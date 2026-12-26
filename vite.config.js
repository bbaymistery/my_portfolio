import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { siteConfig } from './src/siteConfig.js'

// Keep the reference letter out of the published site while its button is hidden
const excludeHiddenReferenceLetter = {
  name: 'exclude-hidden-reference-letter',
  generateBundle(_options, bundle) {
    if (siteConfig.showReferenceLetter) return
    for (const fileName of Object.keys(bundle)) {
      if (/ref_letter.*\.pdf$/.test(fileName)) delete bundle[fileName]
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    excludeHiddenReferenceLetter,
  ],
})
