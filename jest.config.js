/** Configuración de Jest en modo ESM (MSW, React Router y Apollo son ESM). */
export default {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { url: 'http://localhost/' },
  extensionsToTreatAsEsm: ['.jsx'],
  transform: { '\\.jsx?$': 'babel-jest' },
  setupFilesAfterEnv: ['<rootDir>/src/pruebas/setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/browser.js',
    '!src/pruebas/**',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageReporters: ['text', 'html', 'lcov'],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70 },
  },
}
