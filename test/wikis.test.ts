// The wikis of the teams as a part of the site: what is shown, where each link leads, and that nothing in them can stop the others.
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, test } from 'node:test'
import { parse } from 'yaml'
import type { Page } from '../site/pages.ts'
import { serve } from '../site/serve.ts'
import { placeOf, plain, wikiPages, type FromWikis, type Source } from '../site/wikis.ts'
import { tags, wikis, type Commit } from './wikis/make.ts'
import { nasty, tricky } from './wikis/pages.ts'
import { buildWorst } from './wikis/worst.ts'

const root = join(import.meta.dirname, '..'), folder = mkdtempSync(join(tmpdir(), 'handbook-guests-')), settings = join(folder, 'zensical.toml'), site = 'https://pavedroads.github.io/handbook/'
after(() => rmSync(folder, { recursive: true, force: true }))
mkdirSync(join(folder, 'docs'))
writeFileSync(settings, readFileSync(join(root, 'zensical.toml'), 'utf8').replace(/^custom_dir.*$/m, ''))

const ours = (file: string, title: string, body = ''): Page => ({ file, kind: 'do', title, says: title, needs: [], body: `# ${title}\n\n${body}` })
const handbook = [ours('index.md', 'Home'), ours('do/stop-something.md', 'Stop something', '## Stop it at once\n\nWords'), ours('look-up/repositories.md', 'Repositories')]
/** One pixel, white. */
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGP4DwABAQEAsTe5WQAAAABJRU5ErkJggg==', 'base64')

async function read(teams: Record<string, Commit[]>, { ended = {}, from = site, source = 'git' as Source, bad = (_: (team: string, back?: number) => string): string[] => [] } = {}): Promise<FromWikis & { page: (file: string) => Page, said: string[] }> {
  const { folder: there, commit, remove } = wikis(teams, ended)
  process.env.WIKIS = there
  try {
    const all = await wikiPages(handbook, new Set(['schemas/app.schema.json']), settings, from, new Set(bad(commit)), source)
    return { ...all, page: file => { const page = all.pages.find(page => page.file === file); assert.ok(page, `${file} is there`); return page }, said: all.notes.map(({ team, file, line, says }) => `${team}/${file}${line ? `:${line}` : ''} ${says}`) }
  } finally { delete process.env.WIKIS; remove() }
}

describe('The pages of a wiki', () => {
  test('stand below the address of their team, with a title, a pen and the version', async () => {
    const { page, pages, notes, nav } = await read({ checkout: [{ 'README.md': '# Checkout\n\nWe take payments.\n\n- [refunds](refunds.md)\n- [Ask us](ask-us.md)\n', 'ask-us.md': '# Ask us\n\nWords', 'refunds.md': '# refunds\n\nMoney goes back.', 'org/README.md': '# Keep it alive\n\nWords', 'org/keys.md': 'No title', 'LICENSE': 'MIT', '.github/x.md': '# Not a page' }] })
    assert.deepEqual(pages.map(({ file }) => file).sort(), ['teams/checkout/ask-us.md', 'teams/checkout/index.md', 'teams/checkout/org/index.md', 'teams/checkout/org/keys.md', 'teams/checkout/refunds.md', 'teams/index.md'])
    assert.equal(page('teams/checkout/refunds.md').says, 'Money goes back.')
    assert.deepEqual([page('teams/checkout/org/keys.md').title, page('teams/checkout/org/keys.md').body], ['Keys', '# Keys\n\nNo title\n'])
    assert.equal(page('teams/checkout/index.md').wiki!.file, 'README.md')
    assert.deepEqual(notes, [])
    // The front page comes first, then the pages in the order in which it names them.
    assert.deepEqual(nav, [{ Teams: ['teams/index.md', { Checkout: ['teams/checkout/index.md', 'teams/checkout/refunds.md', 'teams/checkout/ask-us.md', { 'Keep it alive': ['teams/checkout/org/index.md', 'teams/checkout/org/keys.md'] }] }] }])
  })

  test('lead to each other, to other wikis and to the handbook, and never to nothing', async () => {
    const { page, said, files } = await read({
      checkout: [{
        'README.md': '# Checkout', 'org/keys.md': '# Keys\n\n## My key is gone\n\n## Again\n\n## Again', 'org/plan.yaml': 'a: b', 'p/a.png': pixel,
        'a.md': [
          '# A', '[1](org/keys.md) [2](org/) [3](./org/keys.md#my-key-is-gone) [4](org/keys.md#again-1) [5](org/plan.yaml) [6](README.md) [7](https://github.com/pavedroads/team-settlement/blob/main/ledger.md) [8](https://github.com/pavedroads/team-settlement) [26](https://github.com/pavedroads/team-settlement/tree/main/more)',
          '[9](https://pavedroads.github.io/handbook/do/stop-something/) [10](https://pavedroads.dev/do/stop-something/#stop-it-at-once) [11](https://pavedroads.dev/schemas/app.schema.json) [12](https://pavedroads.dev/teams/settlement/ledger/) [13](https://a.example/x) [14](mailto:me@a.example) [15](#a) ![16](p/a.png) [28](https://pavedroads.github.io/handbook/#home)',
          '[17][k] and [k] and [K][]', '', '[k]: org/keys.md', '',
          'Gone: [18](gone.md) [19](../../../etc/passwd) [20](https://pavedroads.dev/gone/) [21](#gone) [22][g] ![23](gone.png) [24](org/keys.md#gone) [25](/do/stop-something/) [27](https://pavedroads.github.io/handbook/#gone)', '', '[g]: gone.md', '', 'Plain: [later] a[0][1] [ ]'
        ].join('\n')
      }],
      settlement: [{ 'README.md': '# Settlement', 'ledger.md': '# Ledger', 'more/README.md': '# More' }]
    })
    const lines = page('teams/checkout/a.md').body.split('\n').filter(Boolean)
    assert.deepEqual(lines.slice(1), [
      '[1](org/keys.md) [2](https://github.com/pavedroads/team-checkout/tree/main/org) [3](org/keys.md#my-key-is-gone) [4](org/keys.md#again_1) [5](https://github.com/pavedroads/team-checkout/blob/main/org/plan.yaml) [6](index.md) [7](../settlement/ledger.md) [8](../settlement/index.md) [26](../settlement/more/index.md)',
      '[9](../../do/stop-something.md) [10](../../do/stop-something.md#stop-it-at-once) [11](../../schemas/app.schema.json) [12](../settlement/ledger.md) [13](https://a.example/x) [14](mailto:me@a.example) [15](#a) ![16](p/a.png) [28](../../index.md#home)',
      '[17][k] and [k] and [K][]', '[k]: org/keys.md',
      'Gone: 18 19 20 21 22 23 [24](org/keys.md) 25 [27](../../index.md)', 'Plain: \\[later] a\\[0]\\[1] \\[ ]'
    ])
    assert.equal(said.length, 7)
    assert.ok(said.includes('checkout/a.md:8 `gone.md` is not there. The words stay, without the link.'), said.join('\n'))
    assert.ok(files.get('teams/checkout/p/a.png')!.equals(pixel))
  })

  test('may lead to the page about all teams, which is made last', async () => {
    const all = 'https://pavedroads.github.io/handbook/teams/', { page, said } = await read({ checkout: [{ 'README.md': `# Checkout\n\n[All teams](${all}) and [what waits](${all}#what-waits)` }] })
    assert.match(page('teams/checkout/index.md').body, /\[All teams\]\(\.\.\/index\.md\) and \[what waits\]\(\.\.\/index\.md\)/)
    assert.deepEqual(said, [])
  })

  test('have names that are safe in an address, and no two have the same one', async () => {
    assert.deepEqual(['a b.md', '../x.md', '.x/README.md', 'Ä/ü.md', 'a"><script>.md', 'org/README.md', '日本.md'].map(placeOf), ['a-b.md', 'x/x.md', 'x/index.md', 'A/u.md', 'a-script.md', 'org/index.md', 'x.md'])
    const { pages, said } = await read({ checkout: [{ 'README.md': '# One', 'index.md': '# Two', 'a b.md': '# A', 'a-b.md': '# B', 'c.md': '# C', 'c/README.md': '# D' }] })
    assert.equal(new Set(pages.map(({ file }) => file)).size, pages.length)
    assert.equal(said.filter(line => line.includes('has the same address')).length, 3)
  })

  test('have titles that are only words, because the menu of every page shows them', () => {
    assert.equal(plain('What&#39;s &lt;img src=x onerror=alert(1)&gt; `x` &amp; &quot;y&quot;'), 'What’s img src=x onerror=alert(1) x & y')
    assert.equal(plain('&amp;lt;img src=x onerror=alert(1)&amp;gt; &amp;#60;b&amp;#62; R&amp;D'), 'lt;img src=x onerror=alert(1)gt; #60;b#62; R&D')
  })
})

describe('One broken page stops only itself', () => {
  test('A page of Settlement breaks', async () => {
    const { page, said, pages } = await read({
      settlement: [{ 'README.md': '# Settlement', 'payouts.md': '# Payouts\n\nThe good one' }, { 'payouts.md': '# Payouts\n\n<b>First try</b>' }, { 'payouts.md': '# Payouts\n\nThe new one\n\n<iframe src="https://evil.example"></iframe>' }],
      checkout: [{ 'README.md': '# Checkout' }, { 'how-we-work.md': '# How we work\n\nThe line that Ben mended' }]
    })
    assert.match(page('teams/checkout/how-we-work.md').body, /The line that Ben mended/)
    assert.match(page('teams/settlement/payouts.md').body, /The good one/)
    assert.match(page('teams/settlement/payouts.md').body, /This is an older version[\s\S]*team-settlement\/blob\/main\/payouts\.md/)
    assert.deepEqual(said, ['settlement/payouts.md:5 `<iframe src="https://evil.example">` is HTML, and only Markdown gets onto the site. In an example, put it between backticks.'])
    assert.match(page('teams/index.md').body, /- \*\*team-settlement\/payouts\.md, line 5:\*\* `<iframe/)
    assert.doesNotMatch(JSON.stringify(pages.filter(({ file }) => file !== 'teams/index.md')), /iframe|First try/)
  })

  test('A form from somewhere else', async () => {
    const form = '# Sign in\n\nYour password:\n\n<form action="https://evil.example"><input type="password"></form>'
    const { pages, said, files } = await read({ checkout: [{ 'README.md': '# Checkout', 'sign-in.md': form }] })
    assert.deepEqual(pages.map(({ file }) => file), ['teams/index.md', 'teams/checkout/index.md'])
    assert.match(said.join(), /^checkout\/sign-in\.md:5 `<form action="https:\/\/evil\.example">` is HTML/)
    assert.doesNotMatch(files.get('teams/checkout/wiki.json')!.toString(), /password/)
  })

  test('a page that its team has emptied is gone, and no older version comes back', async () => {
    const { pages, said } = await read({ checkout: [{ 'README.md': '# Checkout', 'a.md': '# A\n\nNobody should have written this' }, { 'a.md': '\n' }] })
    assert.deepEqual([pages.map(({ file }) => file), said], [['teams/index.md', 'teams/checkout/index.md'], []])
  })

  test('a version with which the site could not be built is left out too', async () => {
    const { page } = await read({ checkout: [{ 'README.md': '# Checkout', 'a.md': '# A\n\nOne' }, { 'a.md': '# A\n\nTwo' }] }, { bad: commit => [`teams/checkout/a.md ${commit('checkout')}`] })
    assert.match(page('teams/checkout/a.md').body, /One/)
  })

  test('a page that keeps the reader busy waits for its team, and nobody else waits for it', { timeout: 60_000 }, async () => {
    const { page, said } = await read({ checkout: [{ 'README.md': '# Checkout', 'a.md': `# A\n\n${'['.repeat(250_000)}` }], settlement: [{ 'README.md': '# Settlement' }] })
    assert.match(page('teams/settlement/index.md').body, /# Settlement/)
    assert.match(said.join(), /a\.md the page takes longer than five seconds/)
  })
})

describe('Only plain pictures', () => {
  test('an SVG, a program with the name of a picture, one that is too heavy and one from elsewhere are not shown', async () => {
    const { files, said, pages } = await read({
      checkout: [{
        'README.md': '# Checkout\n\n![b](b.png) ![c](c.png)', 'b.png': '<svg onload="alert(1)"/>', 'c.png': Buffer.concat([pixel, Buffer.alloc(1_000_001)]),
        'svg.md': '# S\n\n![a](a.svg)', 'a.svg': '<svg onload="alert(1)"/>', 'far.md': '# F\n\n![x](https://evil.example/x.png)', 'code.md': '# C\n\n![x](https://github.com/pavedroads/team-checkout/raw/main/b.png)'
      }]
    })
    assert.deepEqual([...files.keys()].sort(), ['teams/checkout/b.png', 'teams/checkout/c.png', 'teams/checkout/wiki.json'])
    for (const name of ['b', 'c']) assert.ok(files.get(`teams/checkout/${name}.png`)!.length < 100)
    assert.equal(pages.length, 2, 'the three pages with a picture that we do not show wait')
    for (const part of ['b.png the file is not the picture', 'c.png the picture is heavier', 'svg.md:3 `a.svg` is not a picture that we show', 'far.md:3 the picture']) assert.ok(said.some(line => line.includes(part)), `${part} in\n${said.join('\n')}`)
  })
})

describe('The wiki of a team that has ended stays', () => {
  test('and each of its pages says whom to ask today', async () => {
    const { page } = await read({ returns: [{ 'README.md': '# Returns', 'a.md': '# A\n\nWords' }] }, { ended: { returns: '2026-12-01' } })
    for (const file of ['teams/returns/index.md', 'teams/returns/a.md']) assert.match(page(file).body, /This team has ended[\s\S]*2026-12-01[\s\S]*\]\(\.\.\/\.\.\/look-up\/repositories\.md\)/)
    assert.match(page('teams/index.md').body, /Ended on 2026-12-01/)
  })
})

describe('While GitHub does not answer', () => {
  test('a wiki stays as the site showed it last, and is read by the same rules', async () => {
    const before = await read({ checkout: [{ 'README.md': '# Checkout\n\n![a](a.png)', 'a.png': pixel, 'refunds.md': '# refunds\n\nMoney goes back' }] }), last = join(folder, 'last')
    for (const [file, inside] of before.files) { mkdirSync(join(last, file, '..'), { recursive: true }); writeFileSync(join(last, file), inside) }
    writeFileSync(join(last, '404.html'), 'Not here')
    const { address, close } = await serve(last, '/handbook/')
    try {
      const { page, said, files } = await read({ checkout: [], settlement: [] }, { from: address })
      assert.equal(page('teams/checkout/refunds.md').body, before.page('teams/checkout/refunds.md').body)
      assert.ok(files.get('teams/checkout/a.png')!.equals(pixel))
      assert.match(page('teams/settlement/index.md').body, /can't be shown here right now[\s\S]*github\.com\/pavedroads\/team-settlement/)
      assert.equal(said.length, 2)
      const seen = JSON.parse(readFileSync(join(last, 'teams/checkout/wiki.json'), 'utf8'))
      seen.pages['refunds.md'].text = '# refunds\n\n<script>alert(1)</script>'
      writeFileSync(join(last, 'teams/checkout/wiki.json'), JSON.stringify(seen))
      assert.ok(!(await read({ checkout: [] }, { from: address })).pages.some(({ file }) => file.endsWith('refunds.md')))
    } finally { await close() }
  })
})

test('the job that reads the wikis may change nothing and gets no secret, and another job publishes', () => {
  const { permissions, jobs } = parse(readFileSync(join(root, '.github/workflows/site.yml'), 'utf8')) as { permissions: object, jobs: Record<string, { permissions: Record<string, string>, steps: { uses?: string, with?: Record<string, unknown> }[] }> }
  assert.deepEqual(permissions, {})
  assert.deepEqual([...new Set(Object.values(jobs.build!.permissions))], ['read'])
  assert.doesNotMatch(JSON.stringify(jobs.build), /secrets\.|github\.token|GITHUB_TOKEN/)
  assert.equal(jobs.build!.steps.find(({ uses }) => uses?.startsWith('actions/checkout@'))!.with!['persist-credentials'], false)
  assert.deepEqual(Object.keys(jobs).filter(name => jobs[name]!.permissions.pages === 'write'), ['publish'])
  assert.ok(jobs.publish!.steps.every(({ uses }) => uses?.startsWith('actions/deploy-pages@')), 'and that one runs nothing of ours')
})

test("Somebody has Ben's account", { timeout: 180_000 }, () => {
  const made = join(folder, 'whole'), stdout = buildWorst(made)
  const files = readdirSync(join(made, 'site'), { recursive: true, encoding: 'utf8' }), teams = files.filter(file => file.startsWith('teams/') && file.endsWith('.html')), said = stdout.split('\n').filter(line => line.startsWith('team-checkout/'))
  assert.equal(teams.filter(file => file.startsWith('teams/settlement/')).length, tricky.filter(text => text.trim()).length + 2)
  assert.deepEqual(teams.filter(file => file.startsWith('teams/checkout/')).sort(), ['teams/checkout/docs/index.html', 'teams/checkout/how-we-work/index.html', 'teams/checkout/index.html'])
  assert.equal(said.length, nasty.length + 1, 'the run names each of them')
  assert.match(readFileSync(join(made, 'site/teams/checkout/how-we-work/index.html'), 'utf8'), /As before/)
  assert.ok(!files.some(file => /^teams\/.*\.(js|css|toml|ya?ml|py)$/.test(file)) && !existsSync('/tmp/ran'))
  // A page of a wiki has the programs and the styles of our own pages, and nothing in it starts anything.
  const page = (file: string) => [...tags(readFileSync(join(made, 'site', file), 'utf8'))], at = (file: string, to = '') => new URL(to, new URL(file.replace(/index\.html$/, ''), site)).href
  const loads = (file: string) => page(file).filter(({ tag, attributes }) => tag === 'script' || tag === 'style' || (tag === 'link' && !/canonical|prev|next/.test(attributes.get('rel') ?? ''))).map(({ tag, attributes }) => `${tag} ${attributes.get('id') ?? ''} ${at(file, attributes.get('src') ?? attributes.get('href'))}`.replace(at(file), '')).sort()
  const usual = loads('do/stop-something/index.html'), known = new Set([...page('do/stop-something/index.html'), ...page('learn/index.html')].map(({ tag }) => tag)), odd: string[] = []
  assert.ok(usual.length >= 4)
  for (const file of teams) {
    assert.deepEqual(loads(file), usual, file)
    for (const { tag, attributes } of page(file)) {
      if (!known.has(tag) && !/^(table|thead|tbody|tr|th|td|ol|dl|dt|dd|blockquote|hr|br|del|em|strong|pre|h[1-6]|details|summary|img|input|label|code|p|div|span)$/.test(tag)) odd.push(`${file}: <${tag}>`)
      for (const [name, value] of attributes) {
        if (name.startsWith('on') || (name === 'style' && !/^text-align: (left|center|right);$/.test(value)) || name === 'srcdoc' || name === 'formaction') odd.push(`${file}: <${tag} ${name}=${value}>`)
        if (/^(href|src|action)$/.test(name) && !/^https?:$|^mailto:$/.test(new URL(value.replaceAll('&amp;', '&'), at(file)).protocol)) odd.push(`${file}: <${tag} ${name}=${value}>`)
      }
    }
  }
  assert.deepEqual(odd, [])
})
