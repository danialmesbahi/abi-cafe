import path from 'path'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tsconfigPaths()],
  resolve: {
    alias: { 'server-only': path.resolve(__dirname, 'tests/unit/empty.ts') },
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts', '../../packages/*/test/**/*.test.ts'],
  },
})
