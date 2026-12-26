import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, test } from 'node:test'
import { pageOf, words } from '@pavedroads/specs'
import { parse, stringify } from 'yaml'
import { drawings } from '../drawings/all.ts'
import { onTop, withNote, withOurLinks } from '../site/make.ts'
import { commandList, commandPage, notDescribed, repositoryPage, withFacts } from '../site/lists.ts'
import { made } from '../site/made.ts'
import { onMain } from '../site/on-main.ts'
import { nav } from '../site/nav.ts'
import { addressOf, kinds, readPage, readPages, type Page } from '../site/pages.ts'
import { missing, needsOf, readRuns } from '../site/runs.ts'

const root = join(import.meta.dirname, '..')
const written = readPages(join(root, 'docs'))
const things = readRuns()
const fromContracts = (await made(things)).pages
const pages = [...written, ...fromContracts]
const page = (file: string) => pages.find(page => page.file === file)!
const top = '---\nkind: do\nsays: One sentence.\nowner: platform\nlook-again: 2027-01-01\n---\n\n'

describe('Four kinds of page, never mixed', () => {
  test('Owen has something to finish', () => {
    const database = page('do/add-a-database.md')
    assert.equal(database.kind, 'do')
    assert.match(database.body, /\n1\. /, 'it holds the steps')
    assert.match(database.body, /\n## If it fails\n/, 'and what to do if one fails')
  })
  test('each page says which kind it is, and a page without one is refused', () => {
    for (const { file, kind } of pages) assert.ok(kind in kinds, file)
    assert.throws(() => readPage('do/x.md', top.replace('kind: do', 'kind: both') + '# X\n'), /do\/x\.md: kind has to be one of learn, do, look-up, understand, not both/)
  })
  test('a page to understand holds no numbered commands to type', () => {
    for (const { file, body } of pages.filter(page => page.kind === 'understand')) assert.doesNotMatch(body, /```console/, `${file} shows commands. Move them to a page of the kind "do".`)
  })
})

describe('One page for each path and each no', () => {
  const named = [...words.noWords.map(pageOf.no), ...words.alarmWords.map(pageOf.alarm), ...Array.from({ length: 10 }, (_, i) => pageOf.rule(`sec-${String(i + 1).padStart(2, '0')}`)), ...['start-an-app', 'ship-a-change', 'connect-a-partner'].map(pageOf.path), ...Object.values(words.kinds).map(pageOf.contract)]
  test('SEC-04 says no', () => {
    const rule = page('rules/sec-04.md')
    assert.match(rule.body, /Open the pull request/, 'how to bring in the fix')
    assert.match(rule.body, /pave exception request SEC-04/, 'how to ask for an exception')
  })
  test('every address that others name has a page', () => {
    const there = new Set(pages.map(page => addressOf(page.file)))
    for (const address of named.map(page => page.slice(words.handbook.length))) assert.ok(there.has(address), `${address} has no page, and a program of ours leads people there`)
  })
  test('each refusal says what it means, and what to do now', () => {
    for (const { file, body } of pages.filter(page => page.file.startsWith('no/') && page.file !== 'no/index.md')) {
      assert.match(body, /\*\*(You read|It was public)/, `${file} does not say what somebody has read`)
      assert.match(body, /\*\*What to do now\*\*/, `${file} does not say what to do now`)
    }
  })
  test('the lists of refusals, rules and alarms name every one of their pages', () => {
    for (const folder of ['no', 'rules', 'alarms', 'paths']) {
      const list = page(`${folder}/index.md`).body
      for (const file of readdirSync(join(root, 'docs', folder))) if (file !== 'index.md') assert.ok(list.includes(`(${file})`), `docs/${folder}/index.md does not name ${file}`)
    }
  })
})

describe('Written pages have an owner and a day', () => {
  test('a page without an owner or a day is refused', () => {
    assert.throws(() => readPage('do/x.md', top.replace('owner: platform\n', '') + '# X\n'), /owner is missing/)
    assert.throws(() => readPage('do/x.md', top.replace('look-again: 2027-01-01\n', '') + '# X\n'), /look-again is missing/)
  })
  test('every owner is a team, and every day is a day', () => {
    for (const { file, owner, lookAgain } of written) {
      assert.match(owner!, /^(platform|security)$/, file)
      assert.match(lookAgain!, /^\d{4}-\d\d-\d\d$/, file)
    }
  })
  test('A page that nobody has looked at', () => {
    const old: Page = { file: 'do/x.md', kind: 'do', title: 'X', body: '# X\n\nText.\n', says: '', needs: [], lookAgain: '2027-03-25' }
    assert.match(withNote(old, things, '2027-03-26'), /^# X\n\n!!! info "Is this still true\?"\n[\s\S]*on 2027-03-25\. It waits since then/)
    assert.equal(withNote(old, things, '2027-03-25'), old.body)
  })
})

describe('The page is wrong, never the reader', () => {
  test('This did not work: the issue names the page and its version', () => {
    const { report } = onTop(page('learn/4-break.md'))
    const link = new URL(report!)
    assert.equal(link.pathname, '/pavedroads/handbook/issues/new')
    assert.equal(link.searchParams.get('template'), 'wrong.yml')
    assert.equal(link.searchParams.get('where'), '4. Break it, /learn/4-break/')
    assert.match(link.searchParams.get('version')!, /^[0-9a-f]{7}$/)
  })
})

describe('What a contract says is not written again', () => {
  test('A new flag', async () => {
    const { commands, common } = await commandList()
    const one = commands.find(({ words }) => words === 'app list')!
    const { body } = commandPage({ commands: [{ ...one, flags: [{ name: 'sleeping', value: 'DAYS', what: 'only apps that nobody called' }] }], common }, things)
    assert.match(body, /\| `--sleeping DAYS` \| only apps that nobody called \|/)
  })
  test('a word between < and > can be read, and is no tag that a browser swallows', () => {
    const ours = ['a', 'br', 'details', 'img', 'li', 'p', 'summary', 'time', 'ul'], text = (body: string) => body.replace(/^([ \t]*)```[^]*?^\1```$/gm, '').replace(/`[^`\n]*`/g, '')
    assert.deepEqual(fromContracts.flatMap(({ file, body }) => [...text(body).matchAll(/<\/?([a-z][\w-]*)[^>\n]*>/gi)].filter(([, tag]) => !ours.includes(tag!)).map(([tag]) => `${file}: ${tag}`)), [])
    assert.match(page('schemas/org-lists/v1/index.md').body, /product-&lt;type>-&lt;app>/)
  })
  test('each block of a contract has a name', () => {
    for (const { file, body } of fromContracts) assert.doesNotMatch(body, /^#+ `?,|undefined/m, file)
    for (const heading of ['`components.NAME` with the type api or web or custom', '`components.NAME` with the type worker']) assert.ok(page('schemas/cell-file/v1/index.md').body.includes(`\n### ${heading}\n`), heading)
  })
  test('how a path is undone is one command, or a sentence that names one', async () => {
    for (const path of written.filter(({ body }) => body.includes('<!-- facts: platform-golden-paths/'))) assert.match((await withFacts(path)).body, /^\| To undo it \| (`[^`]+`|[^`].*) \|$/m, path.file)
  })
  test('the pen on a made page opens the file behind it', () => {
    assert.equal(onTop(page('look-up/what-runs-today.md')).edit, 'https://github.com/pavedroads/handbook/edit/main/runs.yaml')
    assert.equal(onTop(page('do/add-a-database.md')).edit, 'https://github.com/pavedroads/handbook/edit/main/docs/do/add-a-database.md')
  })
  test('each rule, each path and each type has its place: as many as there are cards', async () => {
    const shown = written.flatMap(({ body }) => /^<!-- facts: (\S+) -->$/m.exec(body)?.[1] ?? []).sort()
    const cards = (await Promise.all([['security-guardrails', /^rules\/[^/]+\.yaml$/], ['platform-golden-paths', /^paths\/[^/]+\.yaml$/]].map(async ([repository, which]) =>
      Object.keys(await onMain(repository as string)).filter(file => (which as RegExp).test(file)).map(file => `${repository}/${file}`)))).flat().sort()
    assert.deepEqual(shown, cards)
    const all: string[] = [...words.componentTypes, ...words.resourceTypes].sort(), { body } = page('look-up/types.md')
    // Each type stands there twice: what it is for, and which version is new today.
    assert.deepEqual([...body.matchAll(/^\| `([a-z]+)` \| [^0-9]/gm)].map(([, type]) => type).filter(type => all.includes(type!)).sort(), all)
    assert.deepEqual([...body.matchAll(/^\| `([a-z]+)` \| \d+\.\d+\.\d+ \|/gm)].map(([, type]) => type).sort(), all)
  })
  test('Owen looks for the code of payments', () => {
    const { body } = repositoryPage('product-api-payments: checkout\nproduct-web-old-shop: {team: merchants, retired: 2027-03-01}\nplatform-pave: platform\nteam-checkout: checkout\n')
    assert.match(body, /^\| `payments` \| \[product-api-payments\]\(https:\/\/github\.com\/pavedroads\/product-api-payments\) \| Checkout \|$/m)
    assert.match(body, /^\| `old-shop`, ended 2027-03-01 \| \[product-web-old-shop\]\(\S+\) \| Merchants \|$/m)
    assert.match(body, /^\| `product-<type>-<app>` \| .+ \| `product-api-payments` \|$/m, 'the pattern is the one of specs')
    assert.match(repositoryPage('org: security\n.new: security\n').body, /^\| \[\.new\]\(\S+\) \| nobody has described it here yet \| Security \|$/m, 'a new repository never stops the site')
    assert.ok(!page('look-up/repositories.md').body.includes(notDescribed), 'org has a new repository. Say in site/lists.ts what is in it')
    // The pages where the question comes up lead to this one, and no page of ours explains it a second time.
    for (const file of ['paths/start-an-app.md', 'learn/2-build.md', 'no/name-does-not-fit.md', 'look-up/words.md']) assert.match(page(file).body, /look-up\/repositories\/#how-they-are-called\)/, file)
    assert.deepEqual(written.filter(({ body }) => body.includes('product-<type>-')).map(({ file }) => file), [])
  })
  test('a link to one of our repositories leads straight there, by the name that stands in org', async () => {
    const list = parse((await onMain('org'))['repositories.yaml']!) as Record<string, unknown>
    const lost = pages.flatMap(({ file, body }) => [...body.matchAll(/github\.com\/pavedroads\/(\.?[\w-]+(?:\.[\w-]+)*)/g)].filter(([, name]) => !Object.hasOwn(list, name!)).map(([link]) => `${file} leads to ${link}`))
    assert.deepEqual([...new Set(lost)], [], 'org does not know this name. Has the repository got another one? The list: https://github.com/pavedroads/org/blob/main/repositories.yaml')
  })
  test('a link to a made page works on GitHub, and stays inside the site here', () => {
    const at = 'https://pavedroads.github.io/handbook', from = (body: string): Page => ({ file: 'no/x.md', kind: 'look-up', title: 'X', body, says: '', needs: [] })
    assert.equal(withOurLinks(from(`[a](${at}/look-up/commands/#pave-why) [b](${at}/schemas/app-file/v1/)`), pages), '[a](../look-up/commands.md#pave-why) [b](../schemas/app-file/v1/index.md)')
    assert.throws(() => withOurLinks(from(`[a](${at}/look-up/gone/)`), pages), /docs\/no\/x\.md leads to \/look-up\/gone\/, and no page of ours has that address/)
  })
  test('Tom mends the wrong file: nobody can write a page that is made', () => {
    const files = new Set(written.map(page => page.file))
    for (const { file, madeFrom } of fromContracts) assert.ok(!files.has(file), `docs/${file} is made from ${madeFrom!.file} in ${madeFrom!.repository}. Change that file, and delete this one.`)
  })
})

describe('A page never promises what does not run', () => {
  const promise: Page = { file: 'do/x.md', kind: 'do', title: 'X', body: '# X\n\nText.\n', says: '', needs: ['rollback'] }
  const thing = (name: string, runs?: string, leans: string[] = []) => ({ name, what: `the ${name}`, runs, leans, words: [] })
  test('a page says what is not there yet, with everything that leans on', () => {
    const some = new Map([['rollback', thing('rollback', undefined, ['command'])], ['command', thing('command')]])
    assert.match(withNote(promise, some), /^# X\n\n!!! warning "Not there yet"\n[\s\S]*- the rollback\n +- the command\n[\s\S]*\nText\.\n$/)
  })
  test('the note goes away by itself when all of it runs', () => {
    assert.equal(withNote(promise, new Map([['rollback', thing('rollback', '2026-12-26')]])), promise.body)
  })
  test('a page that forgets to name what it leans on says so all the same: its own commands tell', () => {
    const some = readRuns(stringify({ rollback: { what: 'Going back', runs: 'no', words: ['pave release rollback'] }, command: { what: 'The command', runs: '2026-12-25', seen: 'It ran.', words: ['pave doctor'] }, agents: { what: 'Agents', runs: 'no', words: ['`upkeep`'] } }), '2026-12-25')
    const on = (body: string, needs: string[] = ['command']) => needsOf({ body, needs }, some)
    assert.deepEqual(on('```console\n$ pave release rollback refunds\n```'), ['command', 'rollback'])
    assert.deepEqual(on('Go back with `pave release rollback`, says the agent `upkeep`.', []), ['rollback', 'agents'])
    assert.deepEqual(on('The upkeep of a house. We release rollbacks. pave release rollbacks.'), ['command'])
    // A real page, with wrong needs. As long as going back does not run, its top says so.
    const real = { ...page('do/go-back-a-version.md'), needs: ['command'] }
    assert.ok(needsOf(real, things).includes('rollback'))
    assert.match(withNote(real, new Map([...things, ['rollback', { ...things.get('rollback')!, runs: undefined }]])), /!!! warning "Not there yet"/)
  })
  test('Priya looks up what runs: a page that says it line by line gets no note, because nothing on it is a promise', async () => {
    for (const file of ['look-up/what-runs-today.md', 'look-up/questions.md', 'look-up/commands.md', 'slides/index.md']) assert.equal(withNote(page(file), things), page(file).body, file)
    const { body } = commandPage(await commandList(), new Map([...things, ['rollback', { ...things.get('rollback')!, runs: undefined }]]))
    assert.match(body, /^\| \[`pave release rollback`\]\(#pave-release-rollback\) \| .+ \| not yet \|$/m)
    assert.match(body, /^\| \[`pave whoami`\]\(#pave-whoami\) \| .+ \| yes \|$/m)
    assert.match(body, /### pave release rollback\n[^#]+?\n\*\*Not there yet:\*\* Going back a version with `pave`\. \[What runs today\]\(what-runs-today\.md\)/)
    assert.doesNotMatch(/### pave whoami\n[^#]+/.exec(body)![0], /Not there yet/)
  })
  test('each command on a page belongs to one thing in runs.yaml', async () => {
    const { commands } = await commandList(), known = [...things.values()].flatMap(({ words }) => words)
    const lost = commands.map(({ words }) => `pave ${words}`).filter(command => !known.includes(command))
    assert.deepEqual(lost, [], 'a new command. Write it into the words of the thing in runs.yaml that has to run before it works')
    const gone = known.filter(word => word.startsWith('pave ') && !commands.some(({ words }) => `pave ${words}` === word))
    assert.deepEqual(gone, [], 'runs.yaml names a command that is not there')
  })
  test('a day that does not exist, or has not come, is refused', () => {
    const on = (runs: string, more = {}) => () => readRuns(stringify({ pave: { what: 'Pave', runs, seen: 'It answered.', ...more } }), '2026-12-25')
    assert.throws(on('2027-02-31'), /runs\.yaml: pave: runs is "no" or a day such as 2026-12-26, not 2027-02-31/)
    assert.throws(on('yes'), /not yes/)
    assert.throws(on('2026-12-26'), /pave: 2026-12-26 has not come yet/)
    assert.throws(on('2026-12-25', { seen: '' }), /nobody wrote how they saw it/)
    assert.throws(on('2026-12-25', { leans: ['door'] }), /it leans on door, which is not in the file/)
    assert.equal(on('2026-12-25')().get('pave')!.runs, '2026-12-25')
  })
  test('every name in needs stands in runs.yaml', () => {
    for (const { needs } of pages) missing(needs, things)
  })
})

describe('Nothing gets lost', () => {
  test('a page that no list names is refused, and so is a name without a page', () => {
    assert.throws(() => nav('- index.md\n', [page('index.md'), page('no/our-turn.md')]), /Nobody finds these pages.*no\/our-turn\.md/)
    assert.throws(() => nav('- index.md\n- gone.md\n', [page('index.md')]), /names gone\.md, and there is no such page/)
  })
  test('the drawings in docs/ are the ones that the program makes', () => {
    for (const [name, svg] of Object.entries(drawings)) assert.equal(readFileSync(join(root, `docs/drawings/${name}.svg`), 'utf8'), svg, `docs/drawings/${name}.svg is old. Run: npm run drawings`)
  })
  test('each drawing says in words what it shows', () => {
    for (const { file, body } of written) for (const [, says] of body.matchAll(/!\[([^\]]*)\]\(/g)) assert.ok(says!.length > 40, `docs/${file}: a drawing has no words for somebody who can't see it`)
  })
})
