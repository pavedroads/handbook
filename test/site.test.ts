// Builds the whole site, for both addresses that it will ever have, and follows every link in it.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, test } from 'node:test'
import { wrongAt } from '../site/live.ts'
import { serve } from '../site/serve.ts'

const root = join(import.meta.dirname, '..')
const own = ['https://pavedroads.github.io/handbook/', 'https://pavedroads.dev/']
const folder = mkdtempSync(join(tmpdir(), 'handbook-'))
after(() => rmSync(folder, { recursive: true }))

function build(address: string): Map<string, string> {
  execFileSync('npm', ['run', '-s', 'build'], { cwd: root, env: { ...process.env, SITE_URL: address }, stdio: 'pipe' })
  const site = join(folder, new URL(address).hostname)
  cpSync(join(root, '.made/site'), site, { recursive: true })
  const pages = readdirSync(site, { recursive: true, encoding: 'utf8' }).filter(name => name.endsWith('.html'))
  return new Map(pages.map(name => [name, readFileSync(join(site, name), 'utf8')]))
}

const plain = (text: string) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x2f;', '/')

/** Every address in a page, except those that only name it: canonical, next and the like. */
function* links(html: string) {
  for (const [tag, name] of html.matchAll(/<(a|link|script|img|iframe|form|source|video|audio)\b[^>]*>/g)) {
    const address = /\s(?:href|src|action)="?([^"\s>]+)/.exec(tag)?.[1]
    if (address) yield { tag, name: name!, address: plain(address) }
  }
}

for (const address of own) {
  describe(`the site at ${address}`, () => {
    const pages = build(address)
    const site = join(folder, new URL(address).hostname)
    const base = new URL(address).pathname

    test('every link leads to a page, and every # to a place on it', () => {
      const lost: string[] = []
      for (const [name, html] of pages) {
        const here = new URL(name.replace(/index\.html$/, ''), address)
        for (const { address: to } of links(html)) {
          const there = new URL(to, here)
          if (there.origin !== here.origin) continue
          if (!there.pathname.startsWith(base)) { lost.push(`${name}: ${to} leaves the site`); continue }
          const path = join(site, decodeURIComponent(there.pathname.slice(base.length)))
          const file = existsSync(path) && statSync(path).isDirectory() ? join(path, 'index.html') : path
          if (!existsSync(file)) { lost.push(`${name}: ${to}`); continue }
          const place = decodeURIComponent(there.hash.slice(1))
          if (place && file.endsWith('.html') && !new RegExp(`\\b(id|name)="?${place.replace(/[^\w-]/g, '\\$&')}["\\s>]`).test(readFileSync(file, 'utf8'))) lost.push(`${name}: ${to} has no such place`)
        }
      }
      assert.deepEqual([...new Set(lost)], [])
    })

    test('no page names the other address of the site', () => {
      const other = own.find(one => one !== address)!
      for (const [name, html] of pages) for (const { address: to } of links(html)) assert.ok(!to.startsWith(other), `${name} leads to ${to}`)
    })

    test("nothing comes from a stranger's server: no program, no style, no picture", () => {
      for (const [name, html] of pages) {
        for (const { tag, name: kind, address: to } of links(html)) {
          if (kind === 'a' || /\brel="?(canonical|alternate|next|prev|edit)/.test(tag)) continue
          assert.equal(new URL(to, address).origin, new URL(address).origin, `${name} loads ${to}`)
        }
      }
    })

    test('nothing of ours goes out by mistake', () => {
      for (const [name, html] of pages) assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /<!-- *(try|facts):/, `${name} shows a note from us to us`)
    })
  })
}

test('each night the public site is asked: a page that is gone and a contract that is old are named', async () => {
  const site = join(folder, new URL(own[0]!).hostname), { address, close } = await serve(site, '/handbook/'), quick = { strangers: false, waits: [0] }
  try {
    assert.deepEqual((await wrongAt(address, quick)).wrong, [])
    rmSync(join(site, 'no/our-turn/index.html'))
    writeFileSync(join(site, 'schemas/app-file/v1/app.schema.json'), '{}')
    assert.deepEqual((await wrongAt(address, quick)).wrong, [`${address}no/our-turn/ answers 404`, `${address}schemas/app-file/v1/app.schema.json is not the file that specs has`])
  } finally { close() }
})

test('a page that begins and never ends is named, and the look goes on', async () => {
  const server = createServer((request, response) => { if (request.url === '/') response.writeHead(200, { 'content-type': 'text/html' }).write('<html>'); else response.writeHead(404).end() })
  await new Promise<void>(done => server.listen(0, '127.0.0.1', done))
  const address = `http://127.0.0.1:${(server.address() as { port: number }).port}/`
  try {
    const { wrong } = await wrongAt(address, { strangers: false, waits: [0], within: 200 })
    assert.equal(wrong[0], `${address} answers nothing`)
    assert.ok(wrong.length > 1)
  } finally { server.closeAllConnections(); server.close() }
})
