// Babel solo transforma JSX en las pruebas; los módulos quedan como ESM.
module.exports = {
  presets: [['@babel/preset-react', { runtime: 'automatic' }]],
}
