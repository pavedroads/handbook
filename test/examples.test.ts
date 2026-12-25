// Every example on a page says, in a comment before it, how it is tried:
//   try: run                              each command runs, the real one, against the stand-in of Pave in specs, and has to end well
//   try: run, as marta-nowak              the same, but not as Leila, who is an engineer in Checkout
//   try: run, and answer --purpose "..."  the same, and these are the answers to what Pave asks
//   try: run, and type some words         the same, and this is typed where the command shows nothing
//   try: run, exit 6                      the page shows a no, so the command has to end with this code
//   try: printed by Pave, with A in place of B   the page shows what comes out. docs/start.md of platform-pave has the same lines, and a test there compares them with the real Pave
//   try: read, because ...                the command can't run here, so only its words and flags are checked
//   try: app check, with A in place of B  the page shows what pave app check says to this mistake in the file of refunds
//   try: lines of app-file                the lines go into the whole file of refunds, and the contract checks it
//   try: lines of app-file of payments    the same with the file of another app. For a team: lines of team-file
//   try: shown, because ...               there is nothing to try
// The pages of the first day have a few more, because somebody works on one app there: see tutorial.test.ts.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkFile, readCompany } from '@pavedroads/specs'
import { StandIn } from '@pavedroads/specs/stand-in'
import { parse, stringify } from 'yaml'
import { fileOfApp } from '../site/contracts.ts'
import { commandList } from '../site/lists.ts'
import { folderOf } from '../site/on-main.ts'
import { readPages } from '../site/pages.ts'
import { examplesOf, type Example } from './examples.ts'

const forms = /^(run(, as [a-z-]+)?(, and answer --.+|, and type .+|, exit \d+)?|printed by Pave, with \S+ in place of \S+|read, because .+|app check, with \S+ in place of \S+|lines of (app-file( of \S+)?|team-file)|shown, because .+|run in the app(, and the last one fails)?|written (at the end of \S+|into \S+, (above|in place of) .+)|the app answers at \S+|pave app check answers, with .+ in place of .+)$/
const company: Record<string, string> = readCompany(fileURLToPath(new URL('company', import.meta.resolve('@pavedroads/specs'))))

const written = readPages(join(import.meta.dirname, '../docs'))
const examples = written.flatMap(({ file, body }) => examplesOf(file, body))
/** The commands inside a sentence. Nobody runs them, but a word that `pave` does not know is found there too. */
const inSentences = (file: string, body: string): Example[] => [...body.replace(/^([ \t]*)```[^]*?^\1```$/gm, '').matchAll(/`(pave [^`]+)`/g)].map(([, line]) => ({ page: file, at: `docs/${file}, in a sentence`, how: '', text: `$ ${line}` }))
const typed = ({ text }: Example) => text.split('\n').filter(line => line.startsWith('$ pave ')).map(line => line.slice('$ pave '.length))
/** A command refuses a last day that is over, and the day on a page gets old. So a day in two weeks is typed in its place. */
const soon = (line: string) => line.replace(/\b20\d\d-\d\d-\d\d\b/g, new Date(Date.now() + 14 * 86_400_000).toISOString().slice(0, 10))
const words = (line: string) => [...line.matchAll(/"([^"]*)"|(\S+)/g)].map(found => found[1] ?? found[2]!)

const { read } = await commandList()
const pave = await folderOf('platform-pave')
const [{ platform }, { people }, { compared }, { readApp }] = await Promise.all(['test/help.ts', 'test/stand-in.ts', 'do/check.ts', 'app-file.ts'].map(file => import(`${pave}/command/${file}`)))

describe('Every example is run', () => {
  test('each one says how it is tried', () => {
    for (const { at, how } of examples) assert.match(how, forms, `${at}: write <!-- try: ... --> before the example`)
  })

  test('a word or a flag that the command does not know is found, with its page', () => {
    assert.deepEqual(unknown(examplesOf('do/x.md', '\n```console\n$ pave app status refunds --wat\n```')), ['docs/do/x.md, line 2 below its facts: pave app status refunds --wat: --wat is not a flag of pave app status. Did you mean --wait?'])
    assert.deepEqual(unknown(examples), [])
  })

  test('the same inside a sentence, where nobody runs it', () => {
    assert.deepEqual(unknown(inSentences('no/x.md', 'Type `pave app stauts refunds` and wait.\n\n```console\n$ pave nothing\n```\n')), ['docs/no/x.md, in a sentence: pave app stauts refunds: stauts is not a word here. Did you mean status?'])
    const found = written.flatMap(({ file, body }) => inSentences(file, body))
    assert.ok(found.length > 20)
    assert.deepEqual(unknown(found), [])
  })

  test('each command runs against the stand-in of Pave, and ends as the page says', { timeout: 60_000 }, async t => {
    // The pages of the first day are one story: what is made on the second is used on the fifth.
    const pages = Map.groupBy(examples.filter(({ how }) => how.startsWith('run')), ({ page }) => page.startsWith('learn/') ? 'learn' : page)
    const wrong = await Promise.all([...pages].map(async ([, some]) => {
      const { it, pave, write } = await platform(t), api = new StandIn()
      // The sign-in is the one of the command's own tests. What Pave answers comes from the contract.
      it.pave = (request: { method: string, headers: Record<string, string> }, url: URL, text: string) => api.answer({ method: request.method, path: url.pathname + url.search, headers: request.headers, body: text ? JSON.parse(text) : undefined })
      write('app.yaml', begun)
      const signIn = async (person: string) => {
        people[person] ??= { name: person, groups: [] }
        it.person = person
        const { exit, err } = await pave('login')
        assert.equal(exit, 0, err)
      }
      const lines = some.flatMap(example => typed(example).map(line => ({ example, line })))
      const bad: string[] = []
      for (const { example: { at, how }, line } of lines) {
        const person = /^run, as ([a-z-]+)/.exec(how)?.[1] ?? 'leila-haddad'
        if (it.person !== person || line === lines[0]!.line) await signIn(person)
        const wanted = Number(/exit (\d+)/.exec(how)?.[1] ?? 0), answers = /and answer (.+)/.exec(how)?.[1] ?? ''
        const hidden = /, and type (.+)$/.exec(how)?.[1]
        // A secret is sealed with the real public keys of our clusters. Only they could open it, and it never gets there.
        const { exit, out, err } = await pave(soon(`${line} ${answers}`.trim()), { input: hidden && `${hidden}\n`, more: { PAVE_LETTERS: undefined } })
        // 10 is "accepted, and not ready yet": a good end as well.
        if (exit !== wanted && !(wanted === 0 && exit === 10)) bad.push(`${at}: pave ${line}\n    ended with ${exit}: ${err || out}`)
      }
      return bad
    }))
    assert.deepEqual(wrong.flat(), [], `\n${wrong.flat().join('\n')}`)
    assert.ok(pages.size > 20)
  })

  test('An old word', () => {
    const old = '\n<!-- try: lines of app-file -->\n```yaml\ncomponents:\n  api:\n    environments: {production: {replicas: 3}}\n```'
    assert.deepEqual(wrongLines(examplesOf('do/x.md', old)), ['docs/do/x.md, line 2 below its facts: replicas is not something that may differ between environments. Did you mean copies?'])
    assert.deepEqual(wrongLines(examples), [])
  })

  test('the page shows a mistake as pave app check answers it', () => {
    for (const { at, how, text } of examples) {
      const [, now, before] = /^app check, with (\S+) in place of (\S+)$/.exec(how) ?? []
      if (!now || !before) continue
      const file = fileOfApp('refunds')[1].replace(before, now)
      const { lines } = compared({ folder: '/nowhere', file: '', text: file, app: readApp(file) }, company)
      assert.equal(text, lines.slice(0, text.split('\n').length).join('\n'), at)
    }
  })

  test('what Pave prints is what its own page shows', () => {
    const start = readFileSync(join(pave, 'docs/start.md'), 'utf8'), shown = examples.filter(({ how }) => how.startsWith('printed by Pave'))
    assert.ok(shown.length > 0)
    assert.deepEqual(shown.flatMap(example => notPrinted(example, start)), [])
    assert.deepEqual(notPrinted({ ...shown[0]!, at: 'here', text: shown[0]!.text.replace('/product-api-', '/') }, start), ['here: Pave says "+ repository pavedroads/product-api-gift-cards"'])
  })
})

/** The lines that Pave prints in another way, by its own page. That one cuts a long address: http://lunch.development.… And the price hangs on the answers. */
function notPrinted({ at, how, text }: Example, page: string): string[] {
  const [, now, before] = /, with (\S+) in place of (\S+)$/.exec(how)!, mine = text.split('\n'), theirs = page.replaceAll(before!, now!).split('\n'), first = theirs.indexOf(mine[0]!)
  if (first < 0) return [`${at}: Pave never says "${mine[0]}"`]
  const same = (line: string, there: string) => line.replace(/£\d+/, '£') === there.replace(/£\d+/, '£') || (there.endsWith('…') && line.startsWith(there.slice(0, -1)))
  return mine.flatMap((line, i) => (same(line, theirs[first + i]!) ? [] : [`${at}: Pave says "${theirs[first + i]}"`]))
}

/** An app as it is after its first day: one component, and nothing that it keeps. */
const begun = 'apiVersion: pavedroads.dev/v1\nkind: App\nname: refunds\nowner: checkout\npurpose: Gives a customer their money back\ntier: critical\ndata: confidential\ncomponents:\n  api:\n    type: api\n'

const unknown = (list: Example[]) => list.flatMap(example => typed(example).flatMap(line => {
  try { read(words(line)); return [] } catch (error) { return [`${example.at}: pave ${line}: ${(error as { refusal?: { message: string } }).refusal?.message ?? error}`] }
}))

/** Puts the lines of an example into a whole file of the example company, and says what the contract finds wrong. */
const wrongLines = (list: Example[]) => list.flatMap(({ at, how, text }) => {
  const [, contract, app = 'refunds'] = /^lines of (\S+)(?: of (\S+))?$/.exec(how) ?? []
  if (!contract) return []
  const [file, whole] = contract === 'app-file' ? fileOfApp(app) : ['org/teams/checkout.yaml', company['org/teams/checkout.yaml']!]
  return checkFile(file, stringify(together(parse(whole), parse(text)))).problems.map(({ message }: { message: string }) => `${at}: ${message}`)
})

function together(whole: any, more: any): any {
  if (Array.isArray(whole) && Array.isArray(more)) return [...new Set([...whole, ...more])]
  if (!whole || !more || typeof whole !== 'object' || typeof more !== 'object') return more
  return { ...whole, ...Object.fromEntries(Object.entries(more).map(([key, value]) => [key, together(whole[key], value)])) }
}
