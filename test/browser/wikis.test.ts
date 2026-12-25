// The worst wikis that we could think of, in a real browser. Nothing in them may run: not when a page opens, not under the mouse, not with a click, and not in the search.
import assert from 'node:assert/strict'
import { mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { chromium, type Browser, type Page } from 'playwright-core'
import { serve } from '../../site/serve.ts'
import { buildWorst } from '../wikis/worst.ts'

// Is your browser in a container without our tools? Then build this site before, with test/wikis/worst.ts, and name its folder in WORST.
const mine = mkdtempSync(join(tmpdir(), 'handbook-worst-')), folder = process.env.WORST ?? mine
let browser: Browser, at: string, close: () => void, pages: string[]
before(async () => {
  if (!process.env.WORST) buildWorst(folder)
  pages = readdirSync(join(folder, 'site/teams'), { recursive: true, encoding: 'utf8' }).filter(file => file.endsWith('index.html')).map(file => `teams/${file.replace(/index\.html$/, '')}`);
  ({ address: at, close } = await serve(join(folder, 'site'), '/handbook/'))
  browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {})
}, { timeout: 120_000 })
after(async () => { await browser?.close(); close?.(); rmSync(mine, { recursive: true, force: true }) })

/** A tab that hears when a program of a stranger runs, and when the page asks somebody else for something. */
async function tab(): Promise<{ page: Page, heard: string[] }> {
  const page = await browser.newPage(), heard: string[] = []
  page.on('dialog', async dialog => { heard.push(`${page.url()} says ${dialog.message()}`); await dialog.dismiss() })
  page.on('request', request => { if (!request.url().startsWith(at) && !/^(data|blob):/.test(request.url())) heard.push(`${page.url()} asks ${request.url()}`) })
  return { page, heard }
}

async function search(page: Page, words: string) {
  // The search needs a moment until it has read its list. Before that the key does nothing.
  const open = () => page.evaluate(() => document.activeElement?.shadowRoot?.activeElement?.tagName === 'INPUT')
  for (let tries = 0; tries < 20 && !await open(); tries++) { await page.keyboard.press('Control+k'); await page.waitForTimeout(200) }
  await page.keyboard.press('Control+a')
  await page.keyboard.type(words, { delay: 20 })
}

test('the tab would hear a program that runs', async () => {
  const { page, heard } = await tab()
  await page.goto(at)
  await page.evaluate(() => { document.body.insertAdjacentHTML('beforeend', '<img src="x" onerror="alert(1)">') })
  await page.waitForTimeout(300)
  assert.equal(heard.length, 1)
  await page.close()
})

test("no page runs anything, whatever the mouse and the keys do", { timeout: 120_000 }, async () => {
  assert.ok(pages.length > 40, `${pages.length} pages`)
  const wrong: string[] = [], waiting = [...pages]
  await Promise.all(Array.from({ length: 6 }, async () => {
    const { page, heard } = await tab()
    for (let path = waiting.shift(); path !== undefined; path = waiting.shift()) {
      await page.goto(at + path, { waitUntil: 'load' })
      const odd = await page.evaluate(() => {
        const all = [...document.querySelectorAll('*')], found = all.flatMap(one => [...one.attributes].filter(({ name }) => /^on|^srcdoc$|^formaction$/.test(name)).map(({ name }) => `<${one.localName} ${name}>`))
        for (const one of all) for (const what of ['mouseover', 'mouseenter', 'focus', 'pointerdown', 'toggle', 'error', 'load', 'animationstart']) one.dispatchEvent(new Event(what))
        for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) if (!/^(https?|mailto):$/.test(link.protocol)) found.push(`a link to ${link.href}`)
        const main = document.querySelector('article')!
        return [...found, ...[...main.querySelectorAll('script,iframe,form,object,embed,style,link,base,svg script,meta')].map(({ outerHTML }) => outerHTML.slice(0, 200))]
      })
      // The look of the site writes a title into the page when the mouse rests on it. So here the mouse is a real one.
      // The same happens with a name in a menu that is too long for its place.
      const long = await page.evaluate(() => { let count = 0; for (const one of document.querySelectorAll<HTMLElement>('.md-ellipsis')) if (one.offsetWidth < one.scrollWidth) one.dataset.long = String(count++); return count })
      for (let i = 0; i < long; i++) { await page.locator(`[data-long="${i}"]`).hover({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(400) }
      for (const titled of await page.locator('article :is(a, img)[title]:not(.headerlink)').all()) { await titled.hover({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(400) }
      wrong.push(...[...odd, ...heard.splice(0)].map(one => `/${path}: ${one}`))
    }
    await page.close()
  }))
  assert.deepEqual(wrong, [])
})

test('Leila looks for the payout file', { timeout: 60_000 }, async () => {
  const { page } = await tab()
  await page.goto(at)
  await search(page, 'payout file')
  for (const part of ['teams/settlement/payouts/', 'alarms/']) await page.locator(`a[href*="?h="][href*="${part}"]`).first().waitFor()
  await page.close()
})

test('the search shows their words, and runs none of them', { timeout: 60_000 }, async () => {
  const { page, heard } = await tab()
  await page.goto(`${at}teams/`)
  for (const words of ['onerror', 'script alert', 'onmouseover', 'img src']) {
    await search(page, words)
    await page.locator('a[href*="?h="][href*="teams/"]').first().waitFor()
    await page.waitForTimeout(300)
    // Playwright looks into the part of the page in which the search lives, too.
    assert.equal(await page.locator('a[href*="?h="] :is(img, script, iframe, [onerror], [onmouseover])').count(), 0, words)
  }
  await page.keyboard.press('ArrowDown')
  await Promise.all([page.waitForURL(address => address.search.includes('h=')), page.keyboard.press('Enter')])
  await page.waitForTimeout(500)
  assert.deepEqual(heard, [])
  await page.close()
})
