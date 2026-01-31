import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
    exclude: ['fixtures/**', 'dist/**', 'node_modules/**'],
    testTimeout: 30_000,
    hookTimeout: 30_000
  }
});

