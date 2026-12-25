// Puts the site together in .made/: the pages from docs/, the pages made from contracts, the list of pages and the settings.
// Then Zensical turns .made/docs into .made/site. Nothing in .made/ is ever stored.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stringify } from 'yaml'
import { withFacts } from './lists.ts'
import { made } from './made.ts'
import { nav, toToml, type Entry } from './nav.ts'
import { addressOf, kinds, readPages, type Page } from './pages.ts'
import { missing, needsOf, readRuns, type Things } from './runs.ts'
import { slideFiles } from './slides.ts'
import { wikiPages, type Note, type Source } from './wikis.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
/** MADE leads a test to a folder of its own. */
export const out = process.env.MADE || join(root, '.made')
const github = 'https://github.com/pavedroads'

/** The address comes from GitHub when it publishes, so nothing changes here on the day the site gets a name of its own. */
const siteUrl = (process.env.SITE_URL || 'https://pavedroads.github.io/handbook').replace(/\/*$/, '/')
const version = (process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' })).trim().slice(0, 7)

export function onTop(page: Page): Record<string, string> {
  if (page.wiki || page.kind === 'team') return onTopOfWiki(page, page.wiki!)
  const report = new URLSearchParams({ template: 'wrong.yml', where: `${page.title}, ${addressOf(page.file)}`, version })
  const { repository, file } = page.madeFrom ?? { repository: 'handbook', file: `docs/${page.file}` }
  return {
    title: page.title.replaceAll('`', ''),
    description: page.says,
    kind: page.kind,
    // The front page leads to all four kinds, and is none of them.
    kind_says: page.file === 'index.md' ? '' : kinds[page.kind],
    edit: `${github}/${repository}/edit/main/${file}`,
    edit_says: page.madeFrom ? `Change the file behind this page: ${file} in ${repository}` : 'Change this page',
    report: `${github}/handbook/issues/new?${report}`,
    facts: page.madeFrom
      ? `Made from ${file} in ${repository} each time the site is built. Version ${version}.`
      : `${page.owner![0]!.toUpperCase()}${page.owner!.slice(1)} answers for this page, and looks at it again on ${page.lookAgain}. Version ${version}.`
  }
}

/** A page of a wiki says whose it is, and everything on it leads to that team: the pen, and "This did not work". */
function onTopOfWiki({ file: place, title, says }: Page, { team, title: name, file, commit, at }: NonNullable<Page['wiki']>): Record<string, string> {
  const wiki = `${github}/team-${team}`, report = new URLSearchParams({ template: 'wrong.yml', where: `${title}, ${addressOf(place)}`, version: commit.slice(0, 7) })
  return {
    title, description: says, kind: 'team', kind_says: `Wiki of ${name}`,
    edit: `${wiki}/edit/main/${file.split('/').map(encodeURIComponent).join('/')}`, edit_says: `Change this page in the wiki of ${name}`,
    report: `${wiki}/issues/new?${report}`,
    facts: `${name} writes this page, and nobody else has to read it first.${at && ` Last changed on ${at}.`} Version ${commit.slice(0, 7)}.`
  }
}

/** What a reader has to know first stands right below the title: what does not run yet, and that nobody has looked at the page in time. */
export function withNote(page: Page, things: Things, today = new Date().toISOString().slice(0, 10)): string {
  const up = '../'.repeat(page.file.split('/').length - 1), not = page.saysItself ? [] : missing(needsOf(page, things), things), notes: string[] = []
  if (not.length) notes.push([
    '!!! warning "Not there yet"', '',
    '    This page shows how it will be. Today this does not run yet:', '',
    ...not.map(thing => `    - ${thing.what}`), '',
    `    [What runs today](${up}look-up/what-runs-today.md) has the whole list.`, ''
  ].join('\n'))
  if (page.lookAgain && page.lookAgain < today) notes.push([
    '!!! info "Is this still true?"', '',
    `    Somebody should have looked at this page on ${page.lookAgain}. It waits since then, so take care with it.`, ''
  ].join('\n'))
  return notes.length ? page.body.replace(/^(# .+\n)/, `$1\n${notes.join('\n')}\n`) : page.body
}

/** A drawing goes into the page itself, so that it follows the switch for light and dark, and its words can be searched and copied. */
export const withDrawings = (text: string) =>
  text.replace(/^!\[[^\]]*\]\(\S*drawings\/([a-z-]+)\.svg\)(\{[^}]*\})?$/gm, (_, name) => {
    const svg = readFileSync(join(root, `docs/drawings/${name}.svg`), 'utf8')
    return `<div class="drawing" tabindex="0" role="group" aria-label="Drawing">${svg.replace('<svg ', '<svg data-page="" ').replace(/\n\s*/g, '')}</div>`
  })

/** A page that is made does not lie in docs/, so other pages name it by its whole address. That link works on GitHub too. Here it becomes a link inside the site, whatever address the site has. */
export const withOurLinks = (page: Page, pages: Page[], text = page.body) =>
  text.replace(/\]\(https:\/\/pavedroads\.github\.io\/handbook(\/[^)#\s]*)(#[^)\s]*)?\)/g, (_, address, part = '') => {
    const to = pages.find(one => addressOf(one.file) === address)
    if (!to) throw new Error(`docs/${page.file} leads to ${address}, and no page of ours has that address.`)
    return `](${posix.relative(posix.dirname(page.file), to.file)}${part})`
  })

/** Comments are notes from us to us. None of them goes out. */
const withoutComments = (text: string) => text.replace(/^[ \t]*<!--[\s\S]*?-->[ \t]*\n/gm, '')

function write(file: string, text: string | Buffer) {
  mkdirSync(dirname(join(out, file)), { recursive: true })
  writeFileSync(join(out, file), text)
}

/** Puts everything into .made/. `bad` and `from` are for the case that a wiki stops the site: site/build.ts then makes it again without what was wrong. */
export async function make(bad?: Set<string>, from: Source = 'git'): Promise<{ notes: Note[], wikis: Page[] }> {
  rmSync(out, { recursive: true, force: true })
  cpSync(join(root, 'docs'), join(out, 'docs'), { recursive: true, filter: from => !from.endsWith('.md') && !from.endsWith('nav.yaml') })
  cpSync(join(root, 'parts'), join(out, 'parts'), { recursive: true })
  const settings = (list: Entry[]) => write('zensical.toml', readFileSync(join(root, 'zensical.toml'), 'utf8')
    .replace(/^site_url = .*$/m, () => `site_url = ${JSON.stringify(siteUrl)}`)
    .replace(/^nav = \[\]$/m, () => `nav = ${toToml(list)}`))
  settings([])

  const things = readRuns()
  const { pages: fromContracts, files } = await made(things), ours = new Map<string, string | Buffer>([...files, ...await slideFiles()])
  const pages = [...await Promise.all(readPages(join(root, 'docs')).map(withFacts)), ...fromContracts]
  const twice = pages.map(page => page.file).filter((file, i, all) => all.indexOf(file) !== i)
  if (twice.length) throw new Error(`${twice.join(', ')} is written by hand and made from a contract. Take one away.`)
  const guests = await wikiPages(pages, new Set(ours.keys()), join(out, 'zensical.toml'), siteUrl, bad, from), all = [...pages, ...guests.pages]
  for (const page of pages) write(`docs/${page.file}`, `---\n${stringify(onTop(page))}---\n\n${withDrawings(withoutComments(withOurLinks(page, all, withNote(page, things))))}`)
  for (const page of guests.pages) write(`docs/${page.file}`, `---\n${stringify(onTop(page))}---\n\n${page.body}`)
  for (const [file, inside] of [...ours, ...guests.files]) write(`docs/${file}`, inside)

  settings([...nav(readFileSync(join(root, 'docs/nav.yaml'), 'utf8'), pages), ...guests.nav])
  console.log(`${all.length} pages, ${fromContracts.length} of them made from contracts and ${guests.pages.length} from the wikis, for ${siteUrl}`)
  return { notes: guests.notes, wikis: guests.pages.filter(page => page.wiki) }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await make()
