// Pages that nobody writes: each is made from a contract or a list, every time the site is built.
import { apiPage } from './api.ts'
import { contractPages } from './contracts.ts'
import { evidencePages } from './evidence.ts'
import { lists } from './lists.ts'
import type { Page } from './pages.ts'
import type { Thing } from './runs.ts'
import { slidesPage } from './slides.ts'

export type Made = { pages: Page[], files: Map<string, string> }

export async function made(things: Map<string, Thing>): Promise<Made> {
  const { pages, files } = contractPages(), api = apiPage()
  return { pages: [whatRuns(things), ...await lists(), api.page, ...evidencePages(), ...pages, slidesPage()], files: new Map([...files, ...api.files]) }
}

function whatRuns(things: Map<string, Thing>): Page {
  const all = [...things.values()]
  const day = (runs: string) => `<time datetime="${runs}">${new Date(runs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time>`
  const row = (thing: Thing) => `| ${thing.what} | ${day(thing.runs!)} | ${thing.seen} |`
  return {
    file: 'look-up/what-runs-today.md', kind: 'look-up', title: 'What runs today', needs: [], says: 'What was seen running, and what is not there yet.',
    madeFrom: { repository: 'handbook', file: 'runs.yaml' },
    body: [
      '# What runs today', '',
      'Many pages here were written before the thing they describe was finished. Each of those pages says so at its top. This is the whole list.', '',
      'Something stands in the first table only after it was seen running, with the day and how.', '',
      '## It runs', '', '| What | Since | How we saw it |', '|---|---|---|', ...all.filter(thing => thing.runs).map(row), '',
      '## Not there yet', '', ...all.filter(thing => !thing.runs).map(thing => `- **${thing.what}**${thing.soFar ? `<br>So far: ${thing.soFar}.` : ''}`), ''
    ].join('\n')
  }
}
