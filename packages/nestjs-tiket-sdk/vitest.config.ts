import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@aldok10\/nestjs-tiket-sdk\/(.*)$/,
        replacement: path.resolve(__dirname, 'src/$1.ts'),
      },
      { find: '@aldok10/nestjs-tiket-sdk', replacement: path.resolve(__dirname, 'src/index.ts') },
      {
        find: /^@aldok10\/tiket-sdk\/(.*)$/,
        replacement: path.resolve(__dirname, '../tiket-sdk/src/$1.ts'),
      },
      {
        find: '@aldok10/tiket-sdk',
        replacement: path.resolve(__dirname, '../tiket-sdk/src/index.ts'),
      },
    ],
  },
  test: {
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.dto.ts', 'src/**/*.interfaces.ts'],
      reporter: ['text', 'json-summary'],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
});
