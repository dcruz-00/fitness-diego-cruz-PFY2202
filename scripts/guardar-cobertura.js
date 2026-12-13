// Corre Jest con cobertura y guarda la tabla en docs/cobertura/reporte.txt,
// para que el reporte quede versionado en el repositorio.
import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

const jest = spawnSync(
  process.execPath,
  [
    '--experimental-vm-modules',
    'node_modules/jest/bin/jest.js',
    '--coverage',
    '--coverageReporters=text',
  ],
  { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
)

const tabla = jest.stdout
  .split('\n')
  .map((linea) => linea.trimEnd())
  .join('\n')

mkdirSync('docs/cobertura', { recursive: true })
writeFileSync('docs/cobertura/reporte.txt', tabla)
console.warn('Reporte guardado en docs/cobertura/reporte.txt')

// Si Jest falló (por ejemplo, cobertura bajo el 90 %), el script también falla.
process.exit(jest.status ?? 1)
