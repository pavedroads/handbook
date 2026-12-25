// npm run drawings: writes every drawing as a file, so that GitHub shows it too.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { drawings } from './all.ts'

const folder = join(import.meta.dirname, '../docs/drawings')
mkdirSync(folder, { recursive: true })
for (const [name, svg] of Object.entries(drawings)) writeFileSync(join(folder, `${name}.svg`), svg)
console.log(`${Object.keys(drawings).length} drawings in docs/drawings/`)
