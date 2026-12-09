import { setupServer } from 'msw/node'
import { handlers } from './handlers.js'

// Mismos handlers que el navegador, pero interceptados en Node para Jest.
export const servidor = setupServer(...handlers)
