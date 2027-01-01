
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import '@testing-library/jest-dom/vitest'

export default defineConfig({
  plugins: [
    react(),
    babel({
      plugins: [
        ['babel-plugin-styled-components', {
          displayName: true,
          ssr: true,
          pure: true,
        }],
      ],
    }),
  ],

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.js',
  },
})
