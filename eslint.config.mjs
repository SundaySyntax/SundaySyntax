import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Dropping a field with rest syntax, as in ({ Content: _, ...post }), is intentional.
      '@typescript-eslint/no-unused-vars': ['warn', { ignoreRestSiblings: true }],
      // A static export cannot use the next/image optimizer.
      '@next/next/no-img-element': 'off',
      // Written for the Pages Router; in app/layout.tsx the font link applies to every page.
      '@next/next/no-page-custom-font': 'off',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'node_modules/**']),
]);
