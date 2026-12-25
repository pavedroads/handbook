// The wikis of our teams as pages of this site, below /teams/<team>/. Whoever is in a team changes its wiki alone, so what comes from there is a guest: words, links and pictures.
// site/guests.py says what may not be in a page. Such a page keeps its last good version, and everything else goes on.
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, posix } from 'node:path'
import { promisify } from 'node:util'
import { parse } from 'yaml'
import type { Entry } from './nav.ts'
import { onMain } from './on-main.ts'
import { addressOf, type Page } from './pages.ts'
import { look, privateIn } from './properties.ts'

const root = join(import.meta.dirname, '..'), kept = join(root, '.from'), github = 'https://github.com/pavedroads'

/** One version of one file. `at` is the day of the commit. */
type Version = { commit: string, at: string, text: string }
/** A wiki as it stands in Git at one commit. `older` gives the versions before the newest one, the newest first. */
export type Wiki = { team: string, title: string, purpose: string, ended?: string, commit: string, pages: Map<string, Version>, others: Map<string, number>, older: (file: string) => Promise<Version[]>, bytes: (file: string) => Promise<Buffer> }
/** What the site could not show as somebody wrote it: for the run, for the page about the teams, and for the team. */
export type Note = { team: string, file: string, line?: number, says: string }
type Read = { wrong: [kind: string, what: string][], headings: { id: string, level: number, says: string }[], links: { is: string, kind: string, at: Span, words: Span | null, to: Span | null, id: Span | null }[], made: [tag: string, to: string][], first: string }
type Span = [start: number, end: number]
/** From Git, or as the site showed them last, or not at all. */
export type Source = 'git' | 'site' | 'none'

const readable = (file: string) => file.endsWith('.md'), picture = (file: string) => /\.(png|jpe?g|webp)$/i.test(file)
const heaviest = { page: 300_000, picture: 1_000_000, pages: 300, wiki: 5_000_000, pictures: 20_000_000, versions: 30 }
const inAddress = (file: string) => file.split('/').map(encodeURIComponent).join('/')

// ---------------------------------------------------------------- where a wiki comes from
const git = async (folder: string, until: AbortSignal, ...words: string[]) => (await promisify(execFile)('git', words, { cwd: folder, encoding: 'buffer', maxBuffer: 64 * 1024 * 1024, signal: until, env: { PATH: process.env.PATH, HOME: '/nowhere', GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' } })).stdout

/** A copy with all its history and without a working folder, so that nothing in it is ever run. Within ten minutes the same one will do. */
async function copyOf(repository: string, from: string, until: AbortSignal): Promise<string> {
  const folder = join(kept, `${repository}-${from.startsWith('http') ? Math.floor(Date.now() / 600_000) : `${process.pid}-${Date.now()}`}.git`)
  if (existsSync(folder)) return folder
  mkdirSync(kept, { recursive: true })
  for (const old of readdirSync(kept)) if (old.startsWith(`${repository}-`) && /-\d+\.git$/.test(old) && Number(/-(\d+)\.git$/.exec(old)![1]) < Date.now() / 600_000 - 3) rmSync(join(kept, old), { recursive: true, force: true })
  const mine = mkdtempSync(join(tmpdir(), 'wiki-'))
  const waits = from.startsWith('http') ? [0, 1000, 4000] : [0]
  for (const wait of waits) {
    await new Promise(done => setTimeout(done, wait))
    try {
      await git(tmpdir(), until, 'clone', '--quiet', '--bare', '--single-branch', '--branch', 'main', '--no-tags', from, mine)
      try { renameSync(mine, folder) } catch { if (!existsSync(folder)) return mine; rmSync(mine, { recursive: true, force: true }) }
      return folder
    } catch (error) { if (wait === waits.at(-1)) { rmSync(mine, { recursive: true, force: true }); throw new Error(`${from} could not be read`, { cause: error }) } }
  }
  return mine
}

/** A name that is safe in an address. README.md is the front page of its folder, as on GitHub. */
export function placeOf(file: string): string {
  const safe = (part: string) => part.normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\w.-]+/g, '-').replace(/^[-.]+|-+$/g, '') || 'x'
  const folders = file.split('/'), [, name = '', ending = ''] = /^(.*?)(\.\w+)?$/s.exec(folders.pop()!)!
  return [...folders.map(safe), `${/^readme$/i.test(name) && readable(file) ? 'index' : safe(name)}${ending}`].join('/')
}

async function readWiki(team: string, facts: Pick<Wiki, 'title' | 'purpose' | 'ended'>, from: string): Promise<Wiki> {
  // A minute and a half for each wiki, and a minute more for its older versions and pictures. A wiki that needs longer stays as it was shown last.
  let until = AbortSignal.timeout(90_000), later = false
  const folder = await copyOf(`team-${team}`, from, until), more = () => { if (!later) { later = true; until = AbortSignal.timeout(60_000) } }, text = async (...words: string[]) => (await git(folder, until, ...words)).toString('utf8')
  const commit = (await text('rev-parse', 'main')).trim(), pages = new Map<string, Version>(), others = new Map<string, number>(), blobs = new Map<string, string>()
  let sum = 0
  for (const line of (await text('ls-tree', '-r', '-z', '--long', 'main')).split('\0')) {
    // Only plain files. A link to another file, or to another repository, is none.
    const [, mode, blob, size, file] = /^(\d+) blob (\w+) +(\d+)\t([\s\S]+)$/.exec(line) ?? []
    if (!mode?.startsWith('100') || !file || /[\u0000-\u001f\u007f]/.test(file) || file.startsWith('.')) continue
    blobs.set(file, blob!)
    if (!readable(file) || Number(size) > heaviest.page || pages.size >= heaviest.pages || (sum += Number(size)) > heaviest.wiki) { others.set(file, Number(size)); continue }
    const [last, at] = (await text('log', '-1', '--format=%H %cs', 'main', '--', file)).trim().split(' ') as [string, string]
    pages.set(file, { commit: last, at, text: clean(await text('cat-file', 'blob', blob!)) })
  }
  return {
    team, ...facts, commit, pages, others,
    older: async file => (more(), Promise.all((await text('log', '--format=%H %cs', `--max-count=${heaviest.versions + 1}`, 'main', '--', file).catch(() => '')).trim().split('\n').slice(1).map(async line => {
      const [commit, at] = line.split(' ') as [string, string], inside = await text('show', `${commit}:${file}`).catch(() => '')
      return { commit, at, text: inside.length > heaviest.page ? '' : clean(inside) }
    }))),
    bytes: file => (more(), git(folder, until, 'cat-file', 'blob', blobs.get(file)!))
  }
}

/** Facts at the top are for the team, and signs that no keyboard writes are for nobody. Some of those turn round all the words after them, also ours. */
export const clean = (text: string) => text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\ufeff\u2028-\u202e\u2066-\u2069]/g, '').replace(/^---\n(?:[\s\S]*?\n)?---\n/, '').trimEnd() + '\n'

/** A wiki that nobody can read right now: the site gives back what it showed last. */
async function lastSeen(team: string, facts: Pick<Wiki, 'title' | 'purpose' | 'ended'>, site: string): Promise<Wiki> {
  const answer = await fetch(`${site}teams/${team}/wiki.json`, { signal: AbortSignal.timeout(20_000) }), seen = await answer.json() as { commit: string, pages: Record<string, Version>, pictures: string[] }
  const bytes = async (file: string) => Buffer.from(await (await fetch(`${site}teams/${team}/${inAddress(placeOf(file))}`, { signal: AbortSignal.timeout(20_000) })).arrayBuffer())
  return { team, ...facts, commit: String(seen.commit), pages: new Map(Object.entries(seen.pages)), others: new Map(seen.pictures.map(file => [file, 0])), older: async () => [], bytes }
}

/** Every wiki that org names. WIKIS leads a test to a folder with other ones, and with other files of org. */
export async function readWikis(site: string, notes: Note[], source: Source = 'git', from = process.env.WIKIS): Promise<Wiki[]> {
  const org = from && existsSync(join(from, 'org.json')) ? JSON.parse(readFileSync(join(from, 'org.json'), 'utf8')) as Record<string, string> : await onMain('org'), list = parse(org['repositories.yaml']!) as Record<string, string | { team: string, retired?: string }>
  const wikis = await Promise.all(Object.entries(list).filter(([name]) => name.startsWith('team-')).map(async ([name, line]) => {
    const team = name.slice(5), file = org[`teams/${team}.yaml`], title = `${team[0]!.toUpperCase()}${team.slice(1)}`
    const facts = { title, purpose: file ? String(parse(file).purpose) : 'This team has ended', ...(typeof line === 'object' && line.retired && { ended: String(line.retired) }) }
    try { if (source !== 'git') throw new Error('not from Git this time'); return await readWiki(team, facts, from ? join(from, `${name}.git`) : `${github}/${name}.git`) } catch {
      try {
        if (source === 'none') throw new Error('not at all this time')
        const wiki = await lastSeen(team, facts, site)
        notes.push({ team, file: '', says: 'the newest version of this wiki could not be read, so all its pages stay as they were.' })
        return wiki
      } catch {
        notes.push({ team, file: '', says: 'this wiki could not be read, and the site has no older copy of it.' })
        return { team, ...facts, commit: '', pages: new Map(), others: new Map(), older: async () => [], bytes: async () => Buffer.alloc(0) } satisfies Wiki
      }
    }
  }))
  return wikis.sort((a, b) => a.title.localeCompare(b.title))
}

// ---------------------------------------------------------------- what is wrong with a page, in words
/** Some words out of a page, for a sentence of ours. They stand between backticks, and nothing in them can end that. */
const short = (text: string) => text.replace(/\s+/g, ' ').replace(/[`\\|]/g, '').trim().slice(0, 50).trim() || ' '
const mend: Record<string, (what: string) => string> = {
  html: what => `\`${short(what)}\` is HTML, and only Markdown gets onto the site. In an example, put it between backticks.`,
  link: what => `a link leads to \`${short(what)}\`. Only https, http and mailto may begin one, because others can start a program.`,
  picture: what => `the picture \`${short(what)}\` comes from another site, and that one would learn who reads this page. Put the file into the wiki.`,
  file: what => `\`${short(what)}\` is not a picture that we show. Take PNG, JPEG or WebP. An SVG can hold a program.`,
  title: what => `the title of a link or the words of a picture hold \`${short(what)}\`, and a sign such as \`<\` can begin a program there. Write it in words.`,
  box: what => `\`${short(what)}\` is a kind of box or code that we do not know.`,
  deep: () => 'something is nested more than 80 times.',
  slow: () => 'the page takes longer than five seconds to read. Is there a very long line of brackets or stars in it?',
  broken: () => 'the page could not be read, or a link in it could not be followed.'
}
/** The first line outside a block of code that holds these words. */
function lineOf(text: string, what: string): number | undefined {
  const start = what.split('\n')[0]!.slice(0, 40)
  let code = false
  const at = start ? text.split('\n').findIndex(line => { if (/^\s*(```|~~~)/.test(line)) code = !code; return !code && line.includes(start) }) : -1
  return at < 0 ? undefined : at + 1
}

// ---------------------------------------------------------------- pages of the site
/** Zensical writes a title into its menus as it stands, on every page of the site. So the title of a guest is words, and never a sign that begins a tag or ends an attribute. */
export const plain = (html: string, most = 100) => html.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&').replace(/[<>"`\\\u0000-\u0008\u000e-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]|&(?=#|lt|gt|quot|apos|amp|nbsp)/gi, '').replaceAll("'", '’').replace(/\s+/g, ' ').trim().slice(0, most).trim()
const asTitle = (html: string) => plain(html).replaceAll('&', '&amp;')

type Page1 = { wiki: Wiki, file: string, place: string, version: Version }
type Shown = Page1 & { read: Read, newest: boolean }
export type FromWikis = { pages: Page[], files: Map<string, Buffer>, nav: Entry[], notes: Note[] }

/** `others` are the pages of the handbook, to which a wiki may lead. `bad` holds versions with which the site could not be built, as "teams/checkout/refunds.md commit".
 *  Whatever goes wrong with the wikis, the handbook goes on: with them as they were shown last, or with a page that leads to GitHub. */
export async function wikiPages(others: Page[], files: Set<string>, settings: string, site: string, bad: Set<string> = new Set(), source: Source = 'git'): Promise<FromWikis> {
  const left = (['git', 'site', 'none'] as Source[]).slice(['git', 'site', 'none'].indexOf(source))
  for (const [i, from] of left.entries()) try { return await pagesFrom(from, others, files, settings, site, bad) } catch (error) {
    if (i === left.length - 1) throw error
    console.log(`The wikis could not be read from ${from}: ${(error as Error).message.slice(0, 500)}`)
  }
  throw new Error('There is no source for the wikis')
}

async function pagesFrom(source: Source, others: Page[], files: Set<string>, settings: string, site: string, bad: Set<string>): Promise<FromWikis> {
  const notes: Note[] = [], wikis = await readWikis(site, notes, source)
  const reading = (pages: Map<string, string>) => new Map(Object.entries(pages.size ? JSON.parse(look('guests.py', [settings], JSON.stringify(Object.fromEntries(pages)))) as Record<string, Read> : {}))

  // ---- for each page the newest version that may be shown
  const shown = new Map<string, Shown>()
  const places = new Set<string>(), round = wikis.flatMap(wiki => [...wiki.pages].map(([file, version]): Page1 => ({ wiki, file, place: `teams/${wiki.team}/${placeOf(file)}`, version }))).filter(({ wiki, file, place }) => {
    if (!places.has(addressOf(place))) return places.add(addressOf(place))
    notes.push({ team: wiki.team, file, says: 'another page has the same address on the site, so this one is not shown.' })
    return false
  })
  const wrongIn = ({ place }: { place: string }, version: Version, said: Read): [string, string][] => {
    const wrong = [...said.wrong]
    for (const [tag, to] of said.made) if (tag === 'img' && !picture(to.split(/[?#]/)[0]!) && !wrong.length) wrong.push(['file', to])
    if (bad.has(`${place} ${version.commit}`)) wrong.push(['broken', ''])
    return wrong
  }
  const first = reading(new Map(round.map(({ place, version }) => [place, version.text]))), waiting: { one: Page1, versions: Version[] }[] = []
  for (const one of round) {
    const said = first.get(one.place)!, [wrong] = wrongIn(one, one.version, said)
    // Whoever empties a page wants it gone. So no older version takes its place.
    if (!wrong) { if (one.version.text.trim()) shown.set(one.place, { ...one, read: said, newest: true }); continue }
    const line = lineOf(one.version.text, wrong[1])
    notes.push({ team: one.wiki.team, file: one.file, ...(line && { line }), says: mend[wrong[0]]!(wrong[1]) })
    waiting.push({ one, versions: await one.wiki.older(one.file) })
  }
  // The older ones all at once: the reader has a limited time for each wiki, whatever is in it.
  const older = reading(new Map(waiting.flatMap(({ one, versions }) => versions.map(({ text }, i) => [one.place.replace(/([^/]+)$/, `${i}/$1`), text] as const))))
  for (const { one, versions } of waiting) for (const [i, version] of versions.entries()) {
    const said = older.get(one.place.replace(/([^/]+)$/, `${i}/$1`))!
    if (!version.text.trim() || wrongIn(one, version, said).length) continue
    shown.set(one.place, { ...one, version, read: said, newest: false })
    break
  }

  // ---- where each link leads
  // The page about all teams is made last, out of these notes. A wiki may lead there as well.
  const fixed = new Set([...others.map(({ file }) => file), 'teams/index.md'])
  const byAddress = new Map([...fixed].map(file => [addressOf(file), file])), headings = new Map([...shown.values()].map(({ place, read }) => [place, read.headings]))
  const partOf = (place: string, part: string): string | undefined => {
    const other = headings.has(place) ? undefined : others.find(page => page.file === place)
    if (!headings.has(place)) headings.set(place, other ? reading(new Map([[place, other.body]])).get(place)!.headings : [])
    // GitHub names a second heading with the same words with -1, and our reader with _1.
    const seen = new Map<string, number>()
    for (const { id, says } of headings.get(place)!) {
      const name = plain(says).replaceAll('’', "'").toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-'), before = seen.get(name) ?? 0
      seen.set(name, before + 1)
      if (part === id || part === (before ? `${name}-${before}` : name)) return id
    }
    return undefined
  }
  const pictures = new Map<string, { wiki: Wiki, file: string }>()

  /** The new address of a link, or nothing when only its words can stay. */
  function lead(to: string, { wiki, file, place }: Shown, isPicture: boolean): string | undefined {
    const [, path = '', , part = ''] = /^([^?#]*)(\?[^#]*)?(?:#(.*))?$/s.exec(to) ?? [], words = (text: string) => { try { return decodeURIComponent(text) } catch { return text } }
    const here = (target: string) => posix.relative(posix.dirname(place), target) || posix.basename(target)
    const page = (target: string) => { if (!part) return here(target); const id = partOf(target, words(part)); return id ? `${here(target)}#${id}` : undefined }
    const ofWiki = (wiki: Wiki, inside: string): string | undefined => {
      const name = inside.replace(/\/+$/, ''), front = [name && `${name}/README.md`, name && `${name}/index.md`, !name && 'README.md', !name && 'index.md'].find(one => one && wiki.pages.has(one)), found = wiki.pages.has(name) ? name : front
      if (found) { const target = `teams/${wiki.team}/${placeOf(found)}`; return shown.has(target) ? page(target) ?? here(target) : `${github}/team-${wiki.team}/blob/main/${inAddress(found)}` }
      if (isPicture) { if (!wiki.others.has(name) || !picture(name)) return undefined; const target = `teams/${wiki.team}/${placeOf(name)}`; pictures.set(target, { wiki, file: name }); return here(target) }
      if (wiki.others.has(name)) return `${github}/team-${wiki.team}/blob/main/${inAddress(name)}${part && `#${part}`}`
      return [...wiki.others.keys()].some(one => one.startsWith(`${name}/`)) ? `${github}/team-${wiki.team}/tree/main/${inAddress(name)}` : undefined
    }
    if (!path && part) { const id = partOf(place, words(part)); return id && `#${id}` }
    const other = /^https?:\/\/(?:www\.)?github\.com\/pavedroads\/team-([a-z0-9-]+?)(?:\/(?:blob|tree|raw)\/(?:main|HEAD)(?:\/(.*))?)?\/?$/i.exec(path), theirs = other && wikis.find(({ team }) => team === other[1])
    if (theirs && !isPicture) return ofWiki(theirs, words(other[2] ?? '')) ?? to
    const ours = /^https?:\/\/(?:(?:www\.)?pavedroads\.dev|pavedroads\.github\.io\/handbook)(?:\/(.*))?$/i.exec(path)
    if (ours) {
      const address = `/${ours[1] ?? ''}`, target = byAddress.get(address) ?? byAddress.get(`${address}/`), wiki = /^\/teams\/([a-z0-9-]+)\/(.*?)\/?$/.exec(address)
      if (target) return page(target) ?? here(target)
      if (files.has(address.slice(1))) return here(address.slice(1))
      const guest = wiki && [`teams/${wiki[1]}/${wiki[2] ? `${wiki[2]}.md` : 'index.md'}`, `teams/${wiki[1]}/${wiki[2]}/index.md`].find(one => shown.has(one))
      return guest ? page(guest) ?? here(guest) : undefined
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(path)) return to
    const inside = posix.normalize(path.startsWith('/') ? words(path).slice(1) : posix.join(posix.dirname(file), words(path)))
    return inside.startsWith('..') ? undefined : ofWiki(wiki, inside === '.' ? '' : inside)
  }

  const ready = new Map<string, string>()
  for (const one of shown.values()) {
    const { text, notes: lost } = rewrite(one.version.text, one.read.links, (to, isPicture) => lead(to, one, isPicture))
    ready.set(one.place, text)
    if (one.newest) notes.push(...lost.map(note => ({ team: one.wiki.team, file: one.file, ...note })))
  }

  // ---- once more, as it will be built: every link that is left has to lead somewhere
  const last = reading(ready), out = new Map<string, Buffer>(), lostOnes: string[] = []
  for (const [place, { wrong, made }] of last) {
    const lost = made.find(([, to]) => !/^(https?:|mailto:|#)/i.test(to) && !shown.has(join2(place, to)) && !pictures.has(join2(place, to)) && !files.has(join2(place, to)) && !fixed.has(join2(place, to)))
    if (!wrong.length && !lost) continue
    lostOnes.push(`${place} ${shown.get(place)!.version.commit}`)
    ready.delete(place)
  }
  if (last.size !== ready.size) return pagesFrom(source, others, files, settings, site, new Set([...bad, ...lostOnes]))

  const scratch = mkdtempSync(join(tmpdir(), 'wiki-pictures-')), weight = new Map<Wiki, number>()
  try {
    for (const [target, { wiki, file }] of pictures) {
      const bytes = await wiki.bytes(file).catch(() => Buffer.alloc(0)), sum = (weight.get(wiki) ?? 0) + bytes.length, here = join(scratch, `picture${posix.extname(file)}`)
      writeFileSync(here, bytes)
      weight.set(wiki, sum)
      const wrong = bytes.length > heaviest.picture ? 'the picture is heavier than 1 MB' : sum > heaviest.pictures ? 'the pictures of this wiki are heavier than 20 MB together' : !isPictureInside(bytes) ? 'the file is not the picture that its name says' : (await privateIn([here]).catch(() => ['it can\'t be read'])).length ? 'the picture says in its properties who made it, or where. Save it without them' : undefined
      if (wrong) notes.push({ team: wiki.team, file, says: `${wrong}, so an empty place stands there.` })
      out.set(target, wrong ? empty : bytes)
    }
  } finally { rmSync(scratch, { recursive: true, force: true }) }

  // ---- the pages, their order, and what the site keeps for the day on which GitHub does not answer
  const pages: Page[] = [], nav: Entry[] = []
  for (const wiki of wikis) {
    const mine = [...shown.values()].filter(one => one.wiki === wiki), front = `teams/${wiki.team}/index.md`
    for (const one of mine) pages.push(pageOf(one, ready.get(one.place)!, last.get(one.place)!))
    if (!shown.has(front)) pages.push({ file: front, kind: 'team', title: wiki.title, says: wiki.purpose, needs: [], body: `# ${wiki.title}\n\nThe front page of this wiki can't be shown here right now. [Read it on GitHub](${github}/team-${wiki.team}).\n`, wiki: { team: wiki.team, title: wiki.title, file: 'README.md', commit: wiki.commit, at: '' } })
    const order = [...(ready.get(front) ?? '').matchAll(/\]\(([\w./-]+\.md)/g)].map(([, to]) => join2(front, to!)), rank = (place: string) => (order.indexOf(place) + 1) || 999
    const list = (folder: string): Entry[] => {
      const all = pages.filter(({ file }) => file.startsWith(folder)).map(({ file }) => file), direct = all.filter(file => !file.slice(folder.length).includes('/'))
      const folders = [...new Set(all.filter(file => file.slice(folder.length).includes('/')).map(file => `${folder}${file.slice(folder.length).split('/')[0]}/`))]
      const titled = (file: string) => pages.find(page => page.file === file)?.title
      return [...direct.sort((a, b) => Number(b.endsWith('/index.md')) - Number(a.endsWith('/index.md')) || rank(a) - rank(b) || a.localeCompare(b)), ...folders.sort().map(inner => ({ [titled(`${inner}index.md`) ?? asTitle(inner.slice(folder.length, -1))]: list(inner) }))]
    }
    nav.push({ [wiki.title]: list(`teams/${wiki.team}/`) })
    const kept = { commit: wiki.commit, pages: Object.fromEntries(mine.map(({ file, version }) => [file, version])), pictures: [...pictures].filter(([target, one]) => one.wiki === wiki && out.get(target) !== empty).map(([, { file }]) => file) }
    out.set(`teams/${wiki.team}/wiki.json`, Buffer.from(JSON.stringify(kept)))
  }
  return { pages: [teams(wikis, notes), ...pages], files: out, nav: [{ Teams: ['teams/index.md', ...nav] }], notes }
}
const join2 = (place: string, to: string) => posix.normalize(posix.join(posix.dirname(place), to.split('#')[0]!))
/** A white square, one pixel wide. */
const empty = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGP4DwABAQEAsTe5WQAAAABJRU5ErkJggg==', 'base64')
const isPictureInside = (bytes: Buffer) => bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10])) || bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) || (bytes.subarray(0, 4).toString('latin1') === 'RIFF' && bytes.subarray(8, 12).toString('latin1') === 'WEBP')

/** Puts new addresses into the text. A link that leads nowhere loses its address and keeps its words. */
export function rewrite(source: string, links: Read['links'], lead: (to: string, isPicture: boolean) => string | undefined): { text: string, notes: { line: number, says: string }[] } {
  const bytes = Buffer.from(source), of = (span: Span | null) => span ? bytes.subarray(...span).toString('utf8') : '', edits: [from: number, to: number, text: string][] = [], notes: { line: number, says: string }[] = []
  const name = (words: string) => words.toLowerCase().replace(/\s+/g, ' ').trim(), lineAt = (at: number) => bytes.subarray(0, at).toString('utf8').split('\n').length
  const lost = (to: string, at: number) => notes.push({ line: lineAt(at), says: `\`${short(to)}\` is not there. The words stay, without the link.` })
  const defined = new Map<string, string | undefined>()
  for (const { is, at, id, to } of links) if (is === 'LinkDefinition') {
    const address = of(to), next = lead(address, false)
    defined.set(name(of(id)), next)
    if (next === undefined) { lost(address, at[0]); edits.push([...at, '']) } else if (next !== address) edits.push([...to!, next])
  }
  const onlyWords = (at: Span, words: Span) => edits.push([at[0], words[0], ''], [words[1], at[1], ''])
  for (const { is, kind, at, words, to, id } of links) {
    if (is === 'LinkReference') {
      const key = name(of(id) || of(words))
      if (!defined.has(key)) { const start = bytes.indexOf('[', at[0]); edits.push([start, start, '\\']); if (words && bytes[words[1] + 1] === 0x5b) edits.push([words[1] + 1, words[1] + 1, '\\']) }
      else if (defined.get(key) === undefined) onlyWords(at, words!)
    }
    if (is !== 'Link') continue
    const address = of(to), next = lead(address, kind === 'image')
    if (next === address) continue
    if (next === undefined) { lost(address, at[0]); if (kind === 'autolink') edits.push([at[0], at[1], address.replace(/[<>]/g, '')]); else onlyWords(at, words!) }
    else if (kind === 'autolink') edits.push([...at, `[${address}](${next})`])
    else edits.push([...to!, next])
  }
  let text = bytes
  for (const [from, to, words] of edits.sort((a, b) => b[0] - a[0] || b[1] - a[1])) text = Buffer.concat([text.subarray(0, from), Buffer.from(words), text.subarray(to)])
  return { text: text.toString('utf8'), notes }
}

function pageOf({ wiki, file, place, version, newest }: Shown, body: string, { headings, first }: Read): Page {
  const top = headings.find(({ level }) => level === 1), name = file.split('/').at(-1)!.replace(/\.md$/i, '').replace(/[-_]+/g, ' ')
  const title = asTitle(top?.says ?? '') || asTitle(`${name[0]!.toUpperCase()}${name.slice(1)}`) || wiki.title
  const said = [
    ...(wiki.ended ? ['!!! info "This team has ended"', '', `    It ended on ${wiki.ended}, and nobody changes this page any more. [Repositories](${posix.relative(posix.dirname(place), 'look-up/repositories.md')}) says which team answers for its apps today.`, ''] : []),
    ...(newest ? [] : ['!!! warning "This is an older version"', '', `    It is from ${version.at}. Something in the newest one may not be on this site, so it waits until the team mends it. [Read the newest one on GitHub](${github}/team-${wiki.team}/blob/main/${inAddress(file)}).`, ''])
  ].join('\n')
  const lines = body.split('\n'), at = lines.findIndex(line => /^#\s/.test(line))
  const whole = [...(top ? lines.slice(0, at + 1) : [`# ${title}`]), '', ...(said ? [said] : []), ...(top ? lines.slice(at + 1) : lines)].join('\n')
  return { file: place, kind: 'team', title, says: plain(first, 150) || title, needs: [], body: whole, wiki: { team: wiki.team, title: wiki.title, file, commit: version.commit, at: version.at } }
}

function teams(wikis: Wiki[], notes: Note[]): Page {
  const row = ({ team, title, purpose, ended }: Wiki) => `| [${title}](${team}/index.md) | ${ended ? `Ended on ${ended}` : purpose.replaceAll('|', '\\|')} | [${team}.yaml](${github}/org/blob/main/teams/${team}.yaml) |`
  return {
    file: 'teams/index.md', kind: 'look-up', title: 'Teams', says: 'The wiki of every team: how it works, what it decided, and how to ask it.', needs: [], madeFrom: { repository: 'org', file: 'repositories.yaml' },
    body: [
      '# Teams', '', 'Each team has a wiki: what its apps do, how it works, what it decided, and how to ask it for something. The search looks into all of them.', '',
      '| Team | What it does | Who is in it |', '|---|---|---|', ...wikis.map(row), '',
      'A team changes its own pages, and nobody has to read them first. So each page says at its top whose it is. Only words, links and pictures come from there: no form and no program.', '',
      'A change is here about ten minutes later, and within the hour if Pave is down.', '',
      '## What waits for its team', '',
      ...(notes.length ? ['The site could not show these as they were written:', '', ...notes.map(({ team, file, line, says }) => `- **team-${team}${file && `/${words(file)}`}${line ? `, line ${line}` : ''}:** ${says[0]!.toUpperCase()}${says.slice(1)}`)] : ['Nothing. Every page is shown as its team wrote it.']), ''
    ].join('\n')
  }
}
const words = (file: string) => file.replace(/[^\p{L}\p{N} ./-]/gu, '')
