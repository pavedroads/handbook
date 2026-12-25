// Looks at the site as a visitor does: in a real browser, on a phone and on a big screen, light and dark, and with the keyboard only.
//   npx playwright-core install chromium-headless-shell       once: a small browser without a window, beside your own one
//   npm run look                                              or CHANNEL=chrome npm run look, with the Chrome that you have
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { type Browser, type Page } from 'playwright-core'
import { serve } from '../../site/serve.ts'
import { start } from './start.ts'
import { problems } from './problems.ts'

const site = join(import.meta.dirname, '../../.made/site')
const addresses = [...readFileSync(join(site, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, address]) => new URL(address!).pathname).sort((a, b) => a.length - b.length)
const base = addresses[0]!
const pages = addresses.map(address => address.slice(base.length))
const screens = [{ name: 'phone', width: 390, height: 800 }, { name: 'big screen', width: 1280, height: 900 }]
const schemes = ['light', 'dark'] as const

let browser: Browser | undefined, at: string, close: (() => void) | undefined
before(async () => {
  browser = await start();
  ({ address: at, close } = await serve(site, base))
})
after(async () => { await browser?.close(); close?.() })

/** Opens tabs that hold everything against us: a request to somebody else, and a program that stumbles. */
async function tab(screen = screens[1]!, colorScheme: typeof schemes[number] = 'light') {
  const context = await browser!.newContext({ viewport: screen, colorScheme, reducedMotion: 'reduce' }), page = await context.newPage(), heard: string[] = []
  page.on('request', request => { if (!request.url().startsWith(at) && !request.url().startsWith('data:') && !request.url().startsWith('blob:')) heard.push(`it asks ${request.url()}`) })
  page.on('pageerror', error => heard.push(`a program on it stumbles: ${error.message}`))
  return { page, heard, end: () => context.close() }
}

/** Every page once, several tabs at a time. */
async function each(list: string[], open: () => ReturnType<typeof tab>, look: (page: Page, path: string) => Promise<string[]>): Promise<string[]> {
  const waiting = [...list], wrong: string[] = []
  await Promise.all(Array.from({ length: 6 }, async () => {
    const { page, heard, end } = await open()
    for (let path = waiting.shift(); path !== undefined; path = waiting.shift()) {
      // A file is no page: a browser would store it, or show it alone.
      if (/\.(json|ya?ml|pdf|drawio|webp|png|jpe?g)$/.test(path)) { const { ok, status } = await fetch(at + path); if (!ok) wrong.push(`/${path}: it answers ${status}`); continue }
      const answer = await page.goto(at + path, { waitUntil: 'load' })
      if (answer?.status() !== 200) wrong.push(`/${path}: it answers ${answer?.status()}`)
      wrong.push(...[...await look(page, path), ...heard.splice(0)].map(one => `/${path}: ${one}`))
    }
    await end()
  }))
  return wrong
}
/** Only the number is compared: to show how two long lists differ, Node took more memory than the computer had. */
const none = (wrong: string[]) => assert.equal(wrong.length, 0, `\n${wrong.slice(0, 60).join('\n')}\n${wrong.length} in all`)

describe('Everybody can read it', () => {
  for (const screen of screens) for (const scheme of schemes) test(`every page on a ${screen.name}, ${scheme}`, { timeout: 120_000 }, async () => {
    none(await each(pages, () => tab(screen, scheme), page => page.evaluate(problems)))
  })
})

describe('Every link opens', () => {
  test('whoever starts on the first page can reach every other one, and none is broken', async () => {
    const seen = new Set(['']), broken: string[] = []
    let next = ['']
    while (next.length) {
      const found = new Set<string>()
      broken.push(...await each(next, tab, async page => {
        const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(link => (link as HTMLAnchorElement).href))
        for (const link of links) if (link.startsWith(at)) found.add(link.slice(at.length).split('#')[0]!)
        return []
      }))
      next = [...found].filter(path => !seen.has(path))
      for (const path of next) seen.add(path)
    }
    none(broken)
    none(pages.filter(path => !seen.has(path)).map(path => `/${path}: no link leads there`))
  })
  test('a wrong address leads back to us', async () => {
    const { page, end } = await tab()
    const answer = await page.goto(`${at}no/such/page/`)
    assert.equal(answer!.status(), 404)
    await page.getByRole('link', { name: /first page/i }).first().click()
    assert.equal(page.url(), at)
    await end()
  })
})

describe('With the keyboard only', () => {
  const focus = (page: Page) => page.evaluate(() => {
    const active = document.activeElement as HTMLElement, label = active.matches('input.md-option') ? active.nextElementSibling as HTMLElement : undefined
    const here = label ?? active, box = here.getBoundingClientRect(), look = getComputedStyle(here)
    return { says: (active.getAttribute('aria-label') || active.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60), tag: active.tagName, seen: box.width > 1 && box.height > 1 && box.bottom > 0 && box.top < innerHeight, marked: look.outlineStyle !== 'none' || look.boxShadow !== 'none' }
  })
  test('a page says of which kind it is, and the front page is none of the four', async () => {
    const { page, end } = await tab()
    await page.goto(at)
    assert.equal(await page.locator('p.kind').count(), 0)
    await page.goto(`${at}do/add-a-database/`)
    assert.equal(await page.locator('p.kind').textContent(), 'Do')
    await end()
  })
  test('the first key leads past the menu, and every stop can be seen', async () => {
    const { page, end } = await tab()
    await page.goto(at)
    await page.keyboard.press('Tab')
    assert.match((await focus(page)).says, /skip to content/i)
    const wrong: string[] = []
    for (let stop = 0; stop < 40; stop++) {
      await page.keyboard.press('Tab')
      const { says, tag, seen, marked } = await focus(page)
      if (tag === 'BODY') break
      if (!seen) wrong.push(`stop ${stop + 1}, "${says}" (${tag}): nobody sees where they are`)
      else if (!marked) wrong.push(`stop ${stop + 1}, "${says}" (${tag}): it has no mark`)
    }
    none(wrong)
    await end()
  })
  test('from the first page to the first command of the first day', async () => {
    const { page, end } = await tab()
    await page.goto(at)
    await go(page, /your first day/i)
    assert.equal(page.url(), `${at}learn/`)
    await go(page, /^1\. Get ready/i)
    assert.equal(page.url(), `${at}learn/1-get-ready/`)
    await end()
  })
  test('the search opens with a key, finds a page and leads there', async () => {
    const { page, end } = await tab()
    await page.goto(at)
    // The search needs a moment until it has read its list. Before that the key does nothing.
    const open = () => page.evaluate(() => document.activeElement?.shadowRoot?.activeElement?.tagName === 'INPUT')
    for (let tries = 0; tries < 20 && !await open(); tries++) { await page.keyboard.press('Control+k'); await page.waitForTimeout(200) }
    // Words of a page of ours. The wikis are in the same list, and their teams change them whenever they like.
    await page.keyboard.type('job that failed or was missed', { delay: 20 })
    const found = page.locator('a[href*="?h="]')
    await found.filter({ hasText: 'A job that failed or was missed' }).waitFor()
    await page.keyboard.press('ArrowDown')
    await Promise.all([page.waitForURL(address => address.href !== at), page.keyboard.press('Enter')])
    await page.locator('main', { hasText: /job/i }).waitFor()
    await end()
  })
  test('dark and light can be chosen', async () => {
    const { page, end } = await tab()
    await page.goto(at)
    const scheme = () => page.evaluate(() => document.body.getAttribute('data-md-color-scheme'))
    await go(page, /switch to/i, false)
    const seen = new Set<string | null>()
    for (let press = 0; press < 3; press++) { await page.keyboard.press('Enter'); seen.add(await scheme()) }
    assert.deepEqual([...seen].sort(), ['default', 'slate'])
    await end()
  })

  /** Presses Tab until the right thing has the focus, as somebody without a mouse does. */
  async function go(page: Page, says: RegExp, press = true) {
    for (let stop = 0; stop < 80; stop++) {
      await page.keyboard.press('Tab')
      if (!says.test((await focus(page)).says)) continue
      if (press) await Promise.all([page.waitForNavigation(), page.keyboard.press('Enter')])
      return
    }
    assert.fail(`Nobody gets to ${says} with the Tab key`)
  }
})
