import js from '@eslint/js'
import cypress from 'eslint-plugin-cypress'
import jest from 'eslint-plugin-jest'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import testingLibrary from 'eslint-plugin-testing-library'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'public/mockServiceWorker.js']),

  // Código de la aplicación (React en el navegador)
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Reglas propias del proyecto
      'no-unused-vars': 'error',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      curly: ['error', 'multi-line'],
      'prefer-const': 'error',
      'no-var': 'error',
      'object-shorthand': 'warn',
      'capitalized-comments': ['warn', 'always', { ignoreConsecutiveComments: true }],
    },
  },

  // Archivos de configuración que corren en Node
  {
    files: ['*.config.{js,cjs}', 'babel.config.cjs', 'scripts/**/*.js'],
    languageOptions: { globals: globals.node },
  },

  // Pruebas unitarias con Jest y React Testing Library
  {
    files: ['src/**/*.test.{js,jsx}', 'src/pruebas/**/*.{js,jsx}'],
    extends: [jest.configs['flat/recommended'], testingLibrary.configs['flat/react']],
    languageOptions: { globals: { ...globals.jest, ...globals.node } },
    rules: {
      'jest/consistent-test-it': ['error', { fn: 'test' }],
      'jest/prefer-lowercase-title': ['warn', { ignore: ['describe'] }],
      'react-refresh/only-export-components': 'off',
    },
  },

  // Pruebas E2E con Cypress
  {
    files: ['cypress/**/*.js'],
    extends: [cypress.configs.recommended],
    languageOptions: { globals: globals.mocha },
  },
])
