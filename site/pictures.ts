// What it looks like: the pictures on the page "What runs today", from pictures.yaml. A picture with something else in its file, or without words for somebody who can't see it, stops the build.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'

const root = join(import.meta.dirname, '..'), folder = join(root, 'docs/pictures')
export type Picture = { title: string, taken: string, says: string, file?: string, shows?: string, typed?: string, answer?: string }
export const heaviest = 200_000

/** How large a WebP is. It has to be one picture and nothing else, because programs like to write the place, the day and the name of the computer beside it. */
export function sizeOf(data: Buffer): { width: number, height: number } {
  const part = data.toString('latin1', 12, 16), weight = data.length > 30 ? data.readUInt32LE(16) : 0
  if (data.toString('latin1', 0, 4) !== 'RIFF' || data.toString('latin1', 8, 12) !== 'WEBP') throw new Error('it is no WebP')
  if (!['VP8L', 'VP8 '].includes(part) || data.length !== 20 + weight + weight % 2) throw new Error('its file holds more than the picture. Store it anew, without anything beside it')
  const bits = part === 'VP8L' ? data.readUInt32LE(21) : data.readUInt32LE(26)
  return part === 'VP8L' ? { width: (bits & 0x3fff) + 1, height: (bits >>> 14 & 0x3fff) + 1 } : { width: bits & 0x3fff, height: bits >>> 16 & 0x3fff }
}

export function readPictures(text = readFileSync(join(root, 'pictures.yaml'), 'utf8'), now = new Date()): Picture[] {
  const pictures = parse(text, { schema: 'failsafe' }) as Picture[]
  for (const { title, taken, says, file, shows, typed, answer } of pictures) {
    const wrong = (what: string) => new Error(`pictures.yaml: ${title}: ${what}`), at = new Date(`${taken?.replace(' ', 'T')}Z`)
    if (!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(taken ?? '') || Number.isNaN(at.getTime())) throw wrong(`taken is a day and a minute such as 2026-12-25 09:10, not ${taken}`)
    if (at > now) throw wrong(`${taken} has not come yet`)
    if (!/\b(invented|play(s|ed)?)\b/.test(says ?? '')) throw wrong('says what it is, and what is invented in it: the people, the calls, the money')
    if (file ? !shows || shows.length < 100 || /["[\]]/.test(shows) : !typed || !answer) throw wrong(file ? 'shows has to say what stands on it, for people who can\'t see it, without quotes and square brackets' : 'it needs a file, or typed and answer')
  }
  return pictures
}

/** The day as people say it: 25 December 2026, 09:10. */
const day = (taken: string) => `${new Date(`${taken.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}, ${taken.slice(11)}`

export function picturesPart(pictures = readPictures()): string[] {
  const named = new Set(pictures.map(({ file }) => file)), lost = readdirSync(folder).filter(file => !named.has(file))
  if (lost.length) throw new Error(`No page shows docs/pictures/${lost.join(', docs/pictures/')}. Name it in pictures.yaml, or take it away.`)
  return pictures.flatMap(({ title, taken, says, file, shows, typed, answer }) => {
    const below = `<p class="below" markdown="span"><time datetime="${taken.replace(' ', 'T')}">${day(taken)}.</time> ${says}</p>`
    if (!file) return [`### ${title}`, '', '```console', `$ ${typed}`, ...answer!.trimEnd().split('\n'), '```', '', below, '']
    const data = readFileSync(join(folder, file))
    if (data.length > heaviest) throw new Error(`docs/pictures/${file} is ${data.length} bytes heavy. More than ${heaviest} is slow on a phone.`)
    let size: ReturnType<typeof sizeOf>
    try { size = sizeOf(data) } catch (error) { throw new Error(`docs/pictures/${file}: ${(error as Error).message}.`) }
    return [`### ${title}`, '', `[![${shows}](../pictures/${file}){ width="${size.width}" height="${size.height}" loading="lazy" }](../pictures/${file}){ .picture title="Open this picture alone, to look closer" }`, '', below, '']
  })
}
