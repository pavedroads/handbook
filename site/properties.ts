// What a file says about itself beside what it shows: who made it, on which computer, in which folder. Nobody sees it on the page, and everybody can read it. So none of it goes out.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { folderOf } from './on-main.ts'

/** `leads` and `outline`, for a PDF: the pages that the links on each page lead to, and the page of each entry in the outline. */
export type Inside = { kind: string, said: [name: string, value: string][], pages: string[], leads?: number[][], outline?: number[] }

const root = join(import.meta.dirname, '..')
const python = join(root, '.venv/bin/python')

/** Runs one of our small programs in Python. -I keeps it from loading anything out of the folder that it reads. */
export function look(program: string, words: string[], input?: string): string {
  if (!existsSync(python)) throw new Error('The tools are not here yet. Run: npm run tools')
  return execFileSync(python, ['-I', join(root, 'site', program), ...words], { encoding: 'utf8', input, maxBuffer: 256 * 1024 * 1024, timeout: 240_000 })
}

/** Names of properties that say nothing about a person or a computer. Whatever is not here is refused, so a new kind of property never slips through. */
const harmless: Record<string, RegExp> = {
  pdf: /^(Title|Subject|Creator|Producer|CreationDate|ModDate|Trapped|Link)$/,
  picture: /^(dpi|gamma|srgb|chromaticity|transparency|background|loop|duration|timestamp|jfif|jfif_version|jfif_unit|jfif_density|progressive|progression|icc_profile|Exif (Orientation|XResolution|YResolution|ResolutionUnit|ColorSpace|ExifOffset|YCbCrPositioning))$/,
  drawing: /^(host|type|version|agent|etag|modified|pages|scale|border|compressed)$/
}
const home = /(?:\/(?:home|Users)\/|[A-Za-z]:\\Users\\|\bfile:\/|^\/(?!\/)|^[A-Za-z]:\\|^\\\\)/

/** A drawing of draw.io is text, and the pictures inside it are packed text. */
function drawing(text: string): Inside {
  const top = /<mxfile\b([^>]*)>/.exec(text)?.[1] ?? '', said = [...top.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name!, value!] as [string, string])
  if (/<diagram\b[^>]*>\s*[^\s<]/.test(text)) said.push(['a packed page', ''])
  const packed = [...text.matchAll(/data:image\/[a-z+]+(?:;base64)?,([A-Za-z0-9+/=]{40,})/g)].map(([, inside]) => Buffer.from(inside!, 'base64').toString('utf8'))
  return { kind: 'drawing', said, pages: [text, ...packed] }
}

export function insideOf(files: string[]): Map<string, Inside> {
  const drawings = files.filter(file => file.endsWith('.drawio')), others = files.filter(file => !file.endsWith('.drawio'))
  const read = others.length ? JSON.parse(look('look-inside.py', ['properties', ...others])) as Record<string, Inside> : {}
  return new Map([...Object.entries(read), ...drawings.map(file => [file, drawing(readFileSync(file, 'utf8'))] as const)])
}

/** Says what is private in these files, or nothing. It names the property and never its value, because everybody can read what a check says. */
export async function privateIn(files: string[]): Promise<string[]> {
  // The same patterns as in the check of every repository. They stand once, in platform-workflows.
  const { privateThings } = await import(`${await folderOf('platform-workflows')}/check/private.ts`) as { privateThings: (text: string) => { what: string }[] }
  const wrong: string[] = []
  for (const [file, { kind, said, pages }] of insideOf(files)) {
    const name = file.split('/').at(-1)!, known = harmless[kind] ?? harmless.picture!
    for (const [property, value] of said) {
      const what = !known.test(property) ? 'and we do not know that it is harmless' : home.test(value) ? 'and a folder of a computer stands there' : privateThings(value).map(({ what }) => `and ${what} stands there`)[0]
      if (what) wrong.push(`${name}: its properties have "${property}", ${what}. Take it out, and save the file again.`)
    }
    pages.forEach((words, i) => {
      for (const { what } of privateThings(words)) wrong.push(`${name}${kind === 'pdf' ? `, page ${i + 1}` : ''}: ${what} stands in it. Take it out, and save the file again.`)
      if (/\/(?:home|Users)\/\w|[A-Za-z]:\\Users\\|\bfile:\/\/\//.test(words)) wrong.push(`${name}${kind === 'pdf' ? `, page ${i + 1}` : ''}: the folder of a person stands in it. Take it out, and save the file again.`)
    })
  }
  return [...new Set(wrong)]
}
