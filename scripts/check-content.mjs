// Fails the build if placeholder content is left in the data files.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'src/data'
const patterns = [/\[YOUR [A-Z ]+\]/, /\bTODO\b/, /\bTBD\b/, /lorem ipsum/i, /example\.com/]
let failed = false
for (const f of readdirSync(dir)) {
  const text = readFileSync(join(dir, f), 'utf8')
  text.split('\n').forEach((line, i) => {
    for (const p of patterns)
      if (p.test(line)) {
        console.error(`✖ placeholder in ${dir}/${f}:${i + 1} → ${line.trim()}`)
        failed = true
      }
  })
}
if (failed) process.exit(1)
console.log('✔ content check passed')
