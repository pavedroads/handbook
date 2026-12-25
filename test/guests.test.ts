// What somebody could put into a wiki, and what our reader makes of it.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, test } from 'node:test'
import { look } from '../site/properties.ts'
import { clean } from '../site/wikis.ts'
import { harmless, nasty, tricky } from './wikis/pages.ts'

const folder = mkdtempSync(join(tmpdir(), 'handbook-guests-')), settings = join(folder, 'zensical.toml')
after(() => rmSync(folder, { recursive: true }))
mkdirSync(join(folder, 'docs'))
writeFileSync(settings, readFileSync(join(import.meta.dirname, '../zensical.toml'), 'utf8').replace(/^custom_dir.*$/m, ''))
type Read = { wrong: [string, string][], made: [string, string][], headings: { says: string }[] }
const read = (pages: string[]): Read[] => Object.values(JSON.parse(look('guests.py', [settings], JSON.stringify(Object.fromEntries(pages.map((text, i) => [`teams/x/${String(i).padStart(3, '0')}.md`, clean(text)]))))))

describe('A wiki brings text and pictures only', () => {
  test(`each of ${nasty.length} pages that hide HTML, or a link that starts something, is refused`, () => {
    assert.ok(nasty.length >= 100 && new Set(nasty).size === nasty.length)
    assert.deepEqual(read(nasty).flatMap(({ wrong, made }, i) => wrong.length || made.some(([tag, to]) => tag === 'img' && !/\.(png|jpe?g|webp)$/.test(to)) ? [] : [nasty[i]]), [])
  })
  test(`each of ${harmless.length + tricky.length} harmless ones passes`, () => {
    assert.ok(harmless.length >= 100)
    for (const list of [harmless, tricky]) assert.deepEqual(read(list).flatMap(({ wrong }, i) => wrong.length ? [[list[i], wrong[0]]] : []), [])
  })
})
