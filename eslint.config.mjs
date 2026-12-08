import { defineConfig } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier'
import tsPrefixer from 'eslint-config-ts-prefixer'
import cypress from 'eslint-plugin-cypress'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import prettierPlugin from 'eslint-plugin-prettier'
import reactHooks from 'eslint-plugin-react-hooks'

export default defineConfig([
  {
    ignores: [
      '**/node_modules/**',
      '**/build/**',
      '**/coverage/**',
      '**/images/**',
      '**/instrumented/**',
      '**/.nyc_output/**',
    ],
  },
  ...tsPrefixer,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
        projectService: {
          allowDefaultProject: ['eslint.config.mjs'],
          defaultProject: 'tsconfig.json',
        },
      },
    },
  },
  {
    ...jsxA11y.flatConfigs.recommended,
    files: ['src/**/*.{js,jsx,ts,tsx}'],
  },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
    },
  },
  {
    ...cypress.configs.recommended,
    files: ['cypress/**/*.js', 'cypress.config.ts'],
    rules: {
      ...cypress.configs.recommended.rules,
      // The suite intentionally chains repeated typing/assertions on the same subject.
      'cypress/unsafe-to-chain-command': 'off',
    },
  },
  {
    files: ['**/*.{js,jsx,ts,tsx,mjs,cjs}'],
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      ...eslintConfigPrettier.rules,
      'prettier/prettier': 'warn',
    },
  },
])
