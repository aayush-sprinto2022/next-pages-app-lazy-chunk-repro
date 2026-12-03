// Writes components/heavy/*.js: 300 small modules, so the lazily imported code takes a moment to compile (as in a real app).
const fs = require('fs')
const path = require('path')
const dir = path.join(__dirname, '..', 'components', 'heavy')
fs.mkdirSync(dir, { recursive: true })
const names = []
for (let i = 0; i < 300; i++) {
  const name = `part${i}`
  names.push(name)
  fs.writeFileSync(path.join(dir, `${name}.js`), `export const ${name} = (x) => x * ${i} + ${JSON.stringify('v'.repeat(200))}.length\n`)
}
fs.writeFileSync(
  path.join(dir, 'index.js'),
  names.map((n) => `import { ${n} } from './${n}'`).join('\n') + `\nexport const total = [${names.join(', ')}].reduce((s, f, i) => s + f(i), 0)\n`
)
