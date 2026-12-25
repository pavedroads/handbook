// The page with the slides. The drawing slides/paved-roads-slides.drawio is the source, and draw.io made the PDF beside it. What we say to each slide stands in slides/words.md.
// The pictures are not in Git: each build makes them from the PDF in a few seconds. In Git, every new version of the slides would leave 4 MB of them behind for good.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import type { Page } from './pages.ts'
import { look, privateIn, type Inside } from './properties.ts'

const root = join(import.meta.dirname, '..'), folder = join(root, 'slides'), name = 'paved-roads-slides'
export type Slide = { number: number, title: string, says: string, part: string, words: string[] }

const plain = (html: string) => html.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&nbsp;', ' ').replace(/&#x?a;|&#10;/gi, '\n').replaceAll('&amp;', '&')
const safe = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

/** The words in each box of each slide, in the order in which they were drawn: the title first. */
export function wordsOf(drawing: string): string[][] {
  return drawing.split(/(?=<diagram )/).filter(page => page.startsWith('<diagram ')).map(page => [...page.matchAll(/ value="([^"]*)"/g)]
    .map(([, value]) => plain(plain(value!).replace(/<br\s*\/?>|<\/(?:div|p|li|tr|td|h\d)>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter(words => words && !/^\d+ \/ \d+$/.test(words)))
}

export function readSlides(says: string, drawing: string): Slide[] {
  const words = wordsOf(drawing), slides: Slide[] = []
  let part = ''
  for (const line of says.split('\n')) {
    const heading = /^## (.+)$/.exec(line), slide = /^(\d+)\. \*\*(.+?)\.?\*\* (.+)$/.exec(line)
    if (heading) part = heading[1]!
    if (slide) slides.push({ number: Number(slide[1]), title: slide[2]!, says: slide[3]!, part, words: words[Number(slide[1]) - 1] ?? [] })
  }
  if (slides.length !== words.length || slides.some(({ number }, i) => number !== i + 1)) throw new Error(`slides/words.md has words for ${slides.length} slides, and the drawing has ${words.length} pages. Each page needs one line, in the same order.`)
  return slides
}

/** What a plain export of draw.io leaves out, and a reader of the PDF misses. `words` are those of the drawing: a slide that names another one has to lead somewhere. */
export function lostIn({ said, outline = [], leads = [] }: Inside, words: string[][]): string[] {
  const names = (line: string) => /\bslides? \d/i.test(line)
  return [
    ...(said.some(([name, value]) => name === 'Title' && value && !value.endsWith('.html')) ? [] : ['the title']),
    ...(words.every((_, i) => outline.includes(i + 1)) ? [] : ['the outline']),
    ...(words.every((lines, i) => leads[i]?.length || !lines.some(names)) ? [] : ['the links from one slide to another'])
  ]
}

export function slidesPage(): Page {
  const slides = readSlides(readFileSync(join(folder, 'words.md'), 'utf8'), readFileSync(join(folder, `${name}.drawio`), 'utf8')), all = slides.length
  const one = ({ number, title, says, words }: Slide) => {
    const picture = `${String(number).padStart(2, '0')}.webp`
    return [
      `### ${number}. ${title} { #slide-${number} }`, '',
      `<a class="slide" href="${picture}" title="Open this slide alone, to look closer"><img src="${picture}" width="1600" height="900" loading="lazy" decoding="async" alt="Slide ${number} of ${all}: ${safe(title)}. All its words stand below."></a>`, '',
      says, '',
      `<details class="words"><summary>All words on slide ${number}</summary><ul>${words.map(line => `<li>${safe(line)}</li>`).join('')}</ul></details>`, ''
    ]
  }
  const body = [
    '# The slides', '', `The whole story in ${all} slides: the company, how a team uses the platform, and how it works inside.`, '',
    '!!! info "They show how it will be"', '', '    Every slide shows the end state, with all of it built. [What runs today](../look-up/what-runs-today.md) says how far it is.', '',
    `Fifteen minutes? Look at ${[2, 4, 9, 14, 26, 32, 34, 35].map(number => `[${number}](#slide-${number})`).join(', ').replace(/, (\S+)$/, ' and $1')}. Slides 1 to 37 tell the story, slide 38 is an index, and the others answer questions.`, '',
    'With the keyboard, `→` goes to the next slide and `←` goes back.', '',
    `Take them along: [the slides as a PDF](${name}.pdf), or [the drawing](${name}.drawio) that they are made from. It opens in [draw.io](https://www.drawio.com), and you may change it.`, '',
    ...[...Map.groupBy(slides, ({ part }) => part)].flatMap(([part, some]) => [`## ${part}`, '', ...some.flatMap(one)])
  ]
  return { file: 'slides/index.md', kind: 'understand', title: 'The slides', says: `The whole story in ${all} slides, with the words of each one.`, needs: [], saysItself: true, madeFrom: { repository: 'handbook', file: 'slides/words.md' }, body: body.join('\n') }
}

/** Everything that lies beside the page: a picture of each slide, the PDF and the drawing. A file with something private in it stops the build. */
export async function slideFiles(): Promise<Map<string, Buffer>> {
  const files = [`${name}.pdf`, `${name}.drawio`], wrong = await privateIn(files.map(file => join(folder, file)))
  if (wrong.length) throw new Error(wrong.join('\n'))
  const pdf = join(folder, files[0]!), made = join(root, '.from', `slides-${createHash('sha256').update(readFileSync(pdf)).update(readFileSync(join(root, 'site/look-inside.py'))).digest('hex').slice(0, 12)}`)
  if (!existsSync(made)) {
    const mine = `${made}.${process.pid}`
    look('look-inside.py', ['pictures', pdf, mine])
    try { renameSync(mine, made) } catch (error) { if (!existsSync(made)) throw error; rmSync(mine, { recursive: true, force: true }) }
  }
  return new Map([...files.map(file => [`slides/${file}`, readFileSync(join(folder, file))] as const), ...readdirSync(made).map(file => [`slides/${file}`, readFileSync(join(made, file))] as const)])
}
