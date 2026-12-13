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
    // La consigna pide 70 %; la pauta pide 90 % para CL. Jest falla bajo 90 %.
    global: { statements: 90, functions: 90, lines: 90 },
  },
}
