// Reads the pages that people write: a few lines of facts on top, then plain Markdown.
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { parse } from 'yaml'

export const kinds = { learn: 'Learn', do: 'Do', 'look-up': 'Look up', understand: 'Understand' } as const
export type Kind = keyof typeof kinds

export type Page = {
  /** Where it stands below docs/, such as do/go-back-a-version.md. */
  file: string
  /** One of the four kinds, or a page out of the wiki of a team. */
  kind: Kind | 'team'
  title: string
  body: string
  /** One sentence for search machines and for lists of pages. */
  says: string
  /** Who answers for it, and the day on which somebody looks at it again. Only pages that people write have these two. */
  owner?: string
  lookAgain?: string
  /** What has to run before the page is true: names from runs.yaml. What a command on the page tells by itself does not have to stand here (needsOf in runs.ts). */
  needs: string[]
  /** A page that says itself what runs and what does not, such as "What runs today". A note on top would call the page itself unfinished. */
  saysItself?: true
  /** The file it was made from. Then nobody changes the page by hand. */
  madeFrom?: { repository: string, file: string }
  /** For a page out of a wiki: whose it is, its file there, and which version of it. */
  wiki?: { team: string, title: string, file: string, commit: string, at: string }
}

const known = ['kind', 'says', 'owner', 'look-again', 'needs']

function facts(file: string, text: string): Record<string, any> {
  try {
    const top = parse(text, { schema: 'failsafe' }) ?? {}
    for (const key of Object.keys(top)) if (!known.includes(key)) throw new Error(`${key} is not a fact of a page. The facts are ${known.join(', ')}.`)
    return top
  } catch (error) {
    throw new Error(`docs/${file}, at the top: ${(error as Error).message}`)
  }
}

export function readPage(file: string, text: string): Page {
  const parts = /^---\n([\s\S]*?)\n---\n+([\s\S]*)$/.exec(text)
  if (!parts) throw new Error(`docs/${file}: the page has to begin with its facts, between two lines of ---`)
  const top = facts(file, parts[1]!)
  const body = parts[2]!
  const title = /^# (.+)\n/.exec(body)?.[1]
  if (!title) throw new Error(`docs/${file}: the first line after the facts is the title: # Title`)
  if (!(top.kind in kinds)) throw new Error(`docs/${file}: kind has to be one of ${Object.keys(kinds).join(', ')}, not ${top.kind}`)
  for (const key of ['says', 'owner', 'look-again']) if (!top[key]) throw new Error(`docs/${file}: ${key} is missing at the top`)
  return { file, title, body, kind: top.kind, says: top.says, owner: top.owner, lookAgain: top['look-again'], needs: top.needs ?? [] }
}

export function readPages(folder: string): Page[] {
  return readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter(name => name.endsWith('.md'))
    .sort()
    .map(name => readPage(relative(folder, join(folder, name)), readFileSync(join(folder, name), 'utf8')))
}

/** The words of another repository on a page of ours. Without this a browser takes the <name> in them for a tag, and shows nothing. Between backticks it is safe already. */
export const plain = (text: string) => text.split(/(`[^`]*`)/).map(part => part.startsWith('`') ? part : part.replaceAll('<', '&lt;')).join('')

/** /do/go-back-a-version/ for do/go-back-a-version.md, and /do/ for do/index.md. */
export function addressOf(file: string): string {
  return `/${file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/')}`
}
