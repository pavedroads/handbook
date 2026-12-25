// The pictures of what runs: light enough for a phone, nothing beside the picture in its file, and words for whoever can't see it.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, test } from 'node:test'
import { stringify } from 'yaml'
import { heaviest, picturesPart, readPictures, sizeOf, type Picture } from '../site/pictures.ts'

const folder = join(import.meta.dirname, '../docs/pictures'), read = (file: string) => readFileSync(join(folder, file)), files = readdirSync(folder)
const good: Picture = { title: 'One app', file: 'portal-refunds.webp', taken: '2026-12-25 09:10', shows: 'What stands on the page, word for word. '.repeat(4), says: 'The page of an app. The firm is invented.' }
const reads = (more: Partial<Picture>) => () => readPictures(stringify([{ ...good, ...more }]), new Date('2026-12-25T12:00:00Z'))

describe('What it looks like', () => {
  test('a visitor sees every picture, with its size, its minute, and words for whoever can\'t see it', () => {
    const part = picturesPart().join('\n')
    assert.ok(files.length > 3)
    for (const file of files) {
      const { width, height } = sizeOf(read(file)), [, shows] = part.match(new RegExp(`!\\[([^\\]]+)\\]\\(\\.\\./pictures/${file}\\)\\{ width="${width}" height="${height}"`)) ?? []
      assert.ok(shows && shows.length >= 100, file)
    }
    assert.equal(part.match(/<time datetime="\d{4}-\d\d-\d\dT\d\d:\d\d">/g)?.length, readPictures().length)
  })
  test('a picture is light, and nothing lies beside it in its file: no place, no day, no name of a computer', () => {
    for (const file of files) assert.ok(read(file).length <= heaviest, `${file} is ${read(file).length} bytes heavy`)
    const data = read('portal-refunds.webp'), beside = Buffer.concat([data, Buffer.from('EXIF\x04\x00\x00\x00name', 'latin1')])
    beside.writeUInt32LE(beside.length - 8, 4)
    assert.deepEqual(sizeOf(data), { width: 2112, height: 1656 })
    assert.throws(() => sizeOf(beside), /holds more than the picture/)
    assert.throws(() => sizeOf(Buffer.from('\x89PNG\r\n\x1a\n'.padEnd(40, '0'), 'latin1')), /it is no WebP/)
  })
  test('a picture without its words, its minute or what is invented in it is refused', () => {
    assert.equal(reads({})().length, 1)
    assert.throws(reads({ shows: 'A page.' }), /shows has to say what stands on it/)
    assert.throws(reads({ says: 'The page of an app.' }), /says what it is, and what is invented in it/)
    assert.throws(reads({ taken: '2026-12-25' }), /a day and a minute such as 2026-12-25 09:10, not 2026-12-25/)
    assert.throws(reads({ taken: '2026-12-25 12:01' }), /has not come yet/)
    assert.throws(reads({ file: '' }), /it needs a file, or typed and answer/)
  })
  test('a picture that no page shows does not stay behind', () => {
    assert.throws(() => picturesPart([good]), /No page shows docs\/pictures\/cafe-its-money\.webp/)
  })
})
