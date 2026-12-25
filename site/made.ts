// Pages that nobody writes: each is made from a contract or a list, every time the site is built.
import { join } from 'node:path'
import { apiPage } from './api.ts'
import { contractPages } from './contracts.ts'
import { evidencePages } from './evidence.ts'
import { lists } from './lists.ts'
import { readPages, type Page } from './pages.ts'
import { picturesPart } from './pictures.ts'
import { questionsPage, readQuestions, withoutLost } from './questions.ts'
import type { Thing, Things } from './runs.ts'
import { slidesPage } from './slides.ts'

export type Made = { pages: Page[], files: Map<string, string> }

export async function made(things: Things): Promise<Made> {
  const { pages, files } = contractPages(), api = apiPage(), others = [whatRuns(things), ...await lists(things), api.page, ...evidencePages(), ...pages, slidesPage()]
  const titles = new Map([...readPages(join(import.meta.dirname, '../docs')), ...others].map(({ file, title }) => [file, title]))
  const questions = questionsPage(await withoutLost(readQuestions()), titles, things)
  return { pages: [...others, questions.page], files: new Map([...files, ...api.files, ...questions.files]) }
}

function whatRuns(things: Things): Page {
  const all = [...things.values()]
  const day = (runs: string) => `<time datetime="${runs}">${new Date(runs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time>`
  const row = (thing: Thing) => `| ${thing.what} | ${day(thing.runs!)} | ${thing.seen} |`
  return {
    file: 'look-up/what-runs-today.md', kind: 'look-up', title: 'What runs today', needs: [], saysItself: true, says: 'What was seen running, and what is not there yet.',
    madeFrom: { repository: 'handbook', file: 'runs.yaml' },
    body: [
      '# What runs today', '',
      'Many pages here were written before the thing they describe was finished. Each of those pages says so at its top. This is the whole list.', '',
      'Something stands in the first table only after it was seen running, with the day and how. [What it looks like](#what-it-looks-like) shows some of it.', '',
      '## It runs', '', '| What | Since | How we saw it |', '|---|---|---|', ...all.filter(thing => thing.runs).map(row), '',
      '## Not there yet', '', ...all.filter(thing => !thing.runs).map(thing => `- **${thing.what}**${thing.soFar ? `<br>So far: ${thing.soFar}.` : ''}`), '',
      '## What it looks like', '',
      'Each picture shows a page of the running platform, at the minute that stands below it. We cut it to the part that matters, and changed nothing. The firm, its people and its customers are invented. Click a picture to see it alone.', '',
      ...picturesPart(),
      '### An alarm', '',
      'An alarm has no page of its own. It is an issue on GitHub, such as [the one about messages that waited](https://github.com/pavedroads/product-api-payments/issues/8). We had stopped the program that reads them, to hear it ring.', ''
    ].join('\n')
  }
}
