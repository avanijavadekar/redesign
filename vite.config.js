import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Libraries go in their own file, so no single file is oversized
  build: { rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'animation', test: /node_modules[\\/](gsap|@gsap|lenis|motion|framer-motion|motion-dom|motion-utils)/ }, { name: 'react', test: /node_modules/ }] } } } },
})
