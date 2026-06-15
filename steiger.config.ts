import { defineConfig } from 'steiger';
import fsd from '@feature-sliced/steiger-plugin';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // Test files legitimately reach across layers for fixtures/setup — they
    // are not part of the runtime architecture, so exclude them from FSD checks.
    ignores: ['**/*.test.ts', '**/*.test.tsx'],
  },
  {
    files: ['./src/**'],
    rules: {
      // 1:1 page↔widget pairing is intentional here, not a smell.
      'fsd/insignificant-slice': 'off',
    },
  },
]);
