// The slides in a real browser: with the arrow keys from one to the next, and light on a phone.
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { chromium, type Browser } from 'playwright-core'
import { serve } from '../../site/serve.ts'

const numberOf = (picture: string) => parseInt(picture.split('/').at(-1)!)
let browser: Browser, at: string, close: () => void
before(async () => {
  ({ address: at, close } = await serve(join(import.meta.dirname, '../../.made/site'), '/handbook/'))
  browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {})
})
after(async () => { await browser.close(); close() })

test('with the arrow keys from one slide to the next, and back', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  await page.goto(`${at}slides/`)
  const now = () => page.evaluate(() => { const box = document.activeElement!.getBoundingClientRect(); return { slide: document.activeElement!.getAttribute('href'), seen: box.top >= 0 && box.bottom <= innerHeight } })
  const press = async (key: string) => { await page.keyboard.press(key); return now() }
  const first = await press('ArrowRight')
  assert.match(first.slide!, /0[12]\.webp$/)
  assert.ok(first.seen, 'the whole slide is on the screen')
  const second = await press('ArrowRight')
  assert.equal(numberOf(second.slide!), numberOf(first.slide!) + 1)
  assert.ok(second.seen)
  assert.equal((await press('ArrowLeft')).slide, first.slide)
  await page.close()
})

test('a phone fetches only the slides that somebody looks at', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 } }), asked = new Set<string>()
  page.on('request', request => { if (request.url().endsWith('.webp')) asked.add(request.url()) })
  await page.goto(`${at}slides/`, { waitUntil: 'networkidle' })
  assert.ok(asked.size > 0 && asked.size < 12, `it asked for ${asked.size} slides at once`)
  await page.goto(`${at}slides/#slide-60`)
  await page.locator('a[href$="60.webp"] img').evaluate(async image => { image.scrollIntoView(); await (image as HTMLImageElement).decode() })
  await page.close()
})
