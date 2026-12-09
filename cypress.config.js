import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    supportFile: false,
    fixturesFolder: false,
    video: false,
    // MSW agrega una latencia de 100 a 400 ms a cada respuesta.
    defaultCommandTimeout: 8000,
  },
})
