// Pages made from the lists of other repositories: every command, exit codes, addresses, repositories, base images.
import { words } from '@pavedroads/specs'
import { appOf, appRepository } from '@pavedroads/specs/words'
import { parse } from 'yaml'
import { folderOf, onMain, type Files } from './on-main.ts'
import { addressOf, plain, type Page } from './pages.ts'
import { missing, needsOf, type Things } from './runs.ts'

const code = (text: unknown) => `\`${String(text)}\``
const cell = (text: string) => plain(text).replaceAll('|', '\\|').replaceAll('\n', ' ')
const table = (head: string[], rows: string[][]) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---|').join('')}`, ...rows.map(row => `| ${row.map(cell).join(' | ')} |`), '']

// ---------------------------------------------------------------- commands
type Flag = { name: string, value?: string, words?: readonly string[], what: string }
type Command = { words: string, args?: { name: string, what: string, optional?: true }[], flags?: Flag[], says: string, more?: string, example: string, changes?: 'pave' | 'here', who?: string }

const headings: Record<string, string> = { app: 'Your app', release: 'A new version', partner: 'Another company', exception: 'More time with a rule', access: 'A look inside', team: 'Your team', secret: 'Secrets', agent: 'Agents', '': 'You' }
const sentence = (text: string) => `${text[0]!.toUpperCase()}${text.slice(1)}${/[.?!]$/.test(text) ? '' : '.'}`

type List = { commands: Command[], common: (command: Command) => Flag[], read: (typed: string[]) => { command?: Command } }

export async function commandList(): Promise<List> {
  const pave = await folderOf('platform-cli')
  const [{ commands }, { common, read }] = await Promise.all([import(`${pave}/command/commands.ts`), import(`${pave}/command/read.ts`)])
  return { commands, common, read }
}

/** `things` is what runs today. Somebody who looks a command up reads right there whether it works already. */
export function commandPage({ commands, common }: Pick<List, 'commands' | 'common'>, things: Things): Page {
  const missingFor = ({ words }: Command) => missing(needsOf({ needs: [], body: `pave ${words}` }, things), things).map(({ what }) => what)
  const groups = Map.groupBy(commands, ({ words }) => words.includes(' ') ? words.split(' ')[0]! : '')
  const flags = (list: Flag[]) => table(['Flag', 'It does'], list.filter(flag => flag.what).map(({ name, value, words, what }) => [code(`--${name}${value ? ` ${value}` : ''}`), `${what}${words ? `. One of ${words.map(code).join(', ')}` : ''}`]))
  const line = ({ words, args = [] }: Command) => `pave ${words}${args.map(({ name, optional }) => optional ? ` [${name}]` : ` <${name}>`).join('')}`
  const body = [
    '# Every command', '', 'A command reads `pave <thing> <what to do> <name>`. `pave --help` shows the same on your laptop, and `pave app create --help` everything about one command.', '',
    'What stands in `[ ]` can be left out. A word that is wrong is refused, with the one that you probably meant.', '',
    ...table(['Command', 'It does', 'Runs today'], commands.map(command => [`[${code(`pave ${command.words}`)}](#pave-${command.words.replaceAll(' ', '-')})`, sentence(command.says), missingFor(command).length ? 'not yet' : 'yes'])),
    '## Everywhere the same', '', 'Every command that asks Pave for a change knows these:', '', ...flags(common({ changes: 'pave' } as Command)),
    'Every end has a code that says whose turn it is: [exit codes](exit-codes.md).', ''
  ]
  for (const [thing, list] of groups) {
    if (!(thing in headings) && !list.every(({ words }) => !words.includes(' '))) throw new Error(`pave has a new word, ${thing}. Give it a heading in site/lists.ts.`)
    body.push(`## ${headings[thing] ?? thing}`, '')
    for (const command of list) {
      const not = missingFor(command)
      body.push(`### pave ${command.words}`, '', plain(sentence(command.says)), '', '```text', line(command), '```', '')
      if (not.length) body.push(`**Not there yet:** ${not.join('. ')}. [What runs today](what-runs-today.md) says how far it is.`, '')
      if (command.more) body.push(plain(command.more), '')
      if (command.args?.length) body.push(...command.args.map(({ name, what }) => `- ${code(name)}: ${plain(what)}`), '')
      if (command.flags?.length) body.push(...flags(command.flags))
      if (command.who && command.who !== 'everybody') body.push(`Who may: ${command.who}.`, '')
      body.push('For example:', '', '```console', ...command.example.split('\n').map(one => `$ ${one}`), '```', '')
    }
  }
  return { file: 'look-up/commands.md', kind: 'look-up', title: 'Every command', says: 'Every command of pave, what it does and which flags it takes.', needs: ['command'], saysItself: true, madeFrom: { repository: 'platform-cli', file: 'command/commands.ts' }, body: body.join('\n') }
}

// ---------------------------------------------------------------- exit codes
/** What a code means for a person. The numbers come from specs, and a number without words here is refused. */
const turns: Record<number, [string, string, string]> = {
  0: ['Nobody\'s', 'It is done.', ''],
  3: ['Yours', 'Mend what you typed or wrote, and try again. The answer names the line.', 'mend it'],
  4: ['Yours', 'Sign in again.', 'sign in'],
  5: ['Somebody else\'s', 'They have the role, you do not. The answer names them.', 'ask somebody'],
  6: ['A rule\'s, or a limit\'s', 'The answer names the rule, the fix and who decides.', 'a rule or a limit'],
  9: ['Ours', 'The platform failed. It is not you. The answer says what is done and what is not.', ''],
  10: ['Time\'s', 'Accepted, and not ready yet. In a script this is no error.', '']
}

function exitCodes(): Page {
  const codes = new Map<number, string[]>()
  for (const [status, exit] of Object.entries(words.exitCodes)) codes.set(exit, [...codes.get(exit) ?? [], status])
  for (const exit of codes.keys()) if (!turns[exit]) throw new Error(`specs has a new exit code, ${exit}. Say in site/lists.ts whose turn it is.`)
  const rows = [...codes].sort(([a], [b]) => a - b).map(([exit, status]) => [`**${exit}**`, turns[exit]![0], turns[exit]![1], status.map(code).join(', ')])
  return {
    file: 'look-up/exit-codes.md', kind: 'look-up', title: 'Exit codes', says: 'Every command of pave ends with a number that says whose turn it is.', needs: ['command'], madeFrom: { repository: 'specs', file: 'words.js' },
    body: ['# Exit codes', '', 'Every command of `pave` ends with a number that says whose turn it is. A script reads it with `$?`.', '', ...table(['Code', 'Whose turn', 'What it means', 'Pave answered with'], rows),
      'After every code but 9, a no means that nothing was made and nothing was changed.', '', 'Each no has a page of its own: [When Pave says no](../no/index.md).', ''].join('\n')
  }
}

// ---------------------------------------------------------------- addresses
function addresses(): Page {
  const people = new Set(['', 'portal', 'login', 'api', 'approve'])
  const all = Object.entries(words.addresses) as [string, { what: string, closed?: true }][]
  const row = ([name, { what, closed }]: typeof all[number]) => [code(`http://${name ? `${name}.` : ''}${words.address}`), `${what}${closed ? '. Nothing answers there yet: it opens only once a sign-in stands before it' : ''}`]
  return {
    file: 'look-up/addresses.md', kind: 'look-up', title: 'Addresses', says: 'Every address of the demo. They all lead to one computer.', needs: ['portal', 'yes-page', 'create'], madeFrom: { repository: 'specs', file: 'words.js' },
    body: ['# Addresses', '', `All pages of the demo stand on one computer, behind one door: ${code(words.address)}. A name that ends with \`.localhost\` always leads to the computer in front of you. So these links work on the machine of the demo only, or while you are connected to it.`, '',
      '## Your apps', '', ...table(['Address', 'What is there'], all.filter(([name]) => name.startsWith('<')).map(row)), 'An app without a page for the public has no address outside. `pave app open` knows where to go.', '',
      '## Ours', '', ...table(['Address', 'What is there'], all.filter(([name]) => people.has(name)).map(row)), 'The page for a yes is the only one that ever asks for your key.', '',
      '## Between our own programs', '', 'You never open these. They stand here so that nobody has to guess.', '', ...table(['Address', 'What is there'], all.filter(([name]) => !name.startsWith('<') && !people.has(name)).map(row)),
      '## In your program', '', 'Never write an address into your code. Each component gets what it needs as settings: `PAYMENTS_URL` for an app that it calls, and one for each database, topic and folder that it uses. They differ in each environment, and your code does not.', ''].join('\n')
  }
}

// ---------------------------------------------------------------- repositories
/** What is in each repository, for somebody who looks for something. The list itself, with the teams, comes from org. */
const inside: Record<string, [group: 'use' | 'make', what: string]> = {
  '.github': ['use', 'the first page of the organisation, the forms, and how to propose a change'], handbook: ['use', 'these pages'],
  org: ['use', 'teams, people, budgets, and who is on call'], specs: ['use', 'the contracts: how each file looks, and what Pave answers'],
  'platform-archetypes': ['use', 'what new apps are made from: the archetypes `api`, `web`, `worker` and `job`, each with its starter code and the type behind it. The golden paths lie here too'],
  'platform-agents': ['make', 'one card for each agent, and its tests'], 'platform-cli': ['make', 'Pave: the command, its API, our pages in the portal, and the programs that bring a version live'],
  'platform-clusters': ['make', 'the three clusters, and how to start them on one computer'],
  'platform-deployments': ['make', 'what runs where, written by Pave and read by the clusters'], 'platform-images': ['make', 'which base images and tools we use, copied and signed'],
  'platform-workflows': ['make', 'the shared build, the check and the release for every repository'],
  'security-guardrails': ['make', 'the ten rules, partners, exceptions, and the page for a yes'], 'security-scanning': ['make', 'Porthos, our scanner. It looks for flaws in our images'],
  'security-scanning-results': ['make', 'what our scanner finds. The only private one, because an open list of flaws helps the wrong people first']
}

export const notDescribed = 'nobody has described it here yet'

/** How a repository is called stands here and nowhere else. Every other page leads here. */
const called = [
  '## How they are called', '', 'The first word of a name says whose it is:', '',
  ...table(['Name', 'What it is', 'For example'], [
    [code('platform-<part>'), 'a part of the platform. Platform answers for it', code('platform-cli')],
    [code('security-<part>'), 'the rules, and the scanner that looks for flaws. Security answers for it', code('security-guardrails')],
    [code(appRepository('<type>', '<app>')), 'the code of one app. Its team answers for it', code(appRepository('api', 'payments'))],
    [code('team-<team>'), 'the wiki of one team', code('team-checkout')]
  ]),
  `Four have no such word, because they are for the whole company: ${['.github', 'handbook', 'org'].map(code).join(', ')} and ${code('specs')}. Which team answers for which repository stands in [org](https://github.com/pavedroads/org/blob/main/repositories.yaml), and in the tables below.`, '',
  '- **The app keeps its short name.** You type `payments`, and it stands like that in `app.yaml`, in addresses and in run records. The long name is only for what lies on GitHub: links, the folder of a clone, and the images of a build.',
  '- **What Platform and Security build can have a name of its own.** The name of the repository says what is in it. So Pave, with its command `pave`, lies in `platform-cli`, and Porthos, our scanner, in `security-scanning`.',
  '- **The [type](types.md) is the one that the app was made with.** It stays, also when the app gets other parts later, such as a page beside its api. A new name would leave images and texts behind that still say the old one.', ''
]

type Repository = { name: string, team: string, visibility?: string, retired?: string }

async function repositories(): Promise<Page> {
  return repositoryPage((await onMain('org'))['repositories.yaml']!)
}

/** `text` is the list as it stands in org. */
export function repositoryPage(text: string): Page {
  const list = parse(text) as Record<string, string | Omit<Repository, 'name'>>
  const all: Repository[] = Object.entries(list).map(([name, value]) => ({ name, ...(typeof value === 'string' ? { team: value } : value) }))
  const wikis = all.filter(({ name }) => name.startsWith('team-')), apps = all.filter(({ name }) => appOf(name)), ours = all.filter(one => !wikis.includes(one) && !apps.includes(one))
  const link = ({ name, visibility }: Repository) => visibility === 'private' ? `${name} (private)` : `[${name}](https://github.com/pavedroads/${name})`
  const team = (name: string) => `${name[0]!.toUpperCase()}${name.slice(1)}`
  // A new one without words here still gets its row, because a list of somebody else never stops the site. A test asks for the words.
  const about = (name: string) => inside[name] ?? ['make', notDescribed] as const
  const group = (which: 'use' | 'make') => table(['Repository', 'What is in it', 'Team'], ours.filter(({ name }) => about(name)[0] === which).map(one => [link(one), about(one.name)[1], team(one.team)]))
  return {
    file: 'look-up/repositories.md', kind: 'look-up', title: 'Repositories', says: 'Which repository holds what, how it is called, and which team answers for it.', needs: [], madeFrom: { repository: 'org', file: 'repositories.yaml' },
    body: ['# Repositories', '', 'Each repository belongs to one team, and only that team may write in it. A program compares GitHub with the list in `org` every hour.', '',
      ...called,
      '## You will need these', '', ...group('use'), '## They make the platform', '', ...group('make'),
      ...(apps.length ? ['## Apps', '', ...table(['App', 'Repository', 'Team'], apps.map(one => [`${code(appOf(one.name)!)}${one.retired ? `, ended ${one.retired}` : ''}`, link(one), team(one.team)]))] : ['## Apps', '', 'None yet. Pave makes a repository for each app.', '']),
      '## Wikis', '', ...table(['Repository', 'Team'], wikis.map(one => [link(one), team(one.team)]))].join('\n')
  }
}

// ---------------------------------------------------------------- types
/** What a person has to know to choose one. Versions and sizes come from the type itself, and a type without words here is refused. */
const runs: Record<string, [starts: string, gets: string]> = {
  api: ['another program', 'an address, copies, and a share of the calls when a new version comes'], web: ['a person in a browser', 'the same, and it can be opened to the internet'],
  worker: ['a message', 'one topic to read from, and five tries for each message'], job: ['the clock, or one of us by hand', 'a time, and an alarm when it does not end well'],
  custom: ['you say', 'one container, started your own way. It leaves the path, so Security agrees. The rules stay on']
}
const keeps: Record<string, [holds: string, good: string]> = {
  database: ['rows that belong together', 'PostgreSQL, one for each app and environment. Nobody else can open it'], topic: ['messages from one part to another', 'the same message can come twice'],
  files: ['files that have to stay', 'not for what belongs into a row. There is room for about 1.8 GB in each environment. A full store answers every new file with 500, and no alarm rings before']
}

async function types(): Promise<Page> {
  const files = await onMain('platform-archetypes')
  // The last line is the newest: a new app begins with it.
  const newest = Object.values(parse(files['versions.yaml']!, { schema: 'failsafe' }) as Record<string, Record<string, string>>).at(-1)!
  const behind = Object.entries(newest).map(([type, version]) => {
    if (!(type in runs) && !(type in keeps)) throw new Error(`platform-archetypes has a new type, ${type}. Say in site/lists.ts what a person has to know to choose it.`)
    // The first line of a file says which words of app.yaml it stands behind.
    const file = Object.keys(files).find(name => name.endsWith(`-${version}.yaml`) && name.startsWith('types/') && files[name]!.split('\n')[0]!.includes(code(type)))
    if (!file) throw new Error(`versions.yaml in platform-archetypes names ${type} ${version}, and no file in types/ says that it stands behind ${type}`)
    return { type, version, file, text: files[file]! }
  })
  /** The three sizes as they stand in the type: 'memory: ${{"small": "384Mi", ...}[...size]}'. The last one of a kind is the most that it may take. */
  const sizes = (type: string, what: 'cpu' | 'memory') => {
    const found = [...behind.find(one => one.type === type)!.text.matchAll(new RegExp(`^ *${what}: '\\$\\{(\\{.+?\\})\\[environmentConfigs\\.size\\]`, 'gm'))].at(-1)
    if (!found) throw new Error(`types/ in platform-archetypes does not say any more how much ${what} each size of ${type} gets`)
    return JSON.parse(found[1]!) as Record<string, string>
  }
  const cpu = (text: string) => text.endsWith('m') ? `${Number(text.slice(0, -1)) / 10}% of a core` : `${text} core${text === '1' ? '' : 's'}`, memory = (text: string) => text.replace(/(M|G)i$/, ' $1B')
  const rows = (words: typeof runs) => Object.entries(words).map(([type, [first, second]]) => [code(type), first, second])
  return {
    file: 'look-up/types.md', kind: 'look-up', title: 'Types', says: 'Five types for a part that runs, and three for what it keeps.', needs: ['create', 'custom'], madeFrom: { repository: 'platform-archetypes', file: 'versions.yaml' },
    body: ['# Types', '', 'A type says what a part of your app is, and the platform then knows how to run it. A type is for good. To change it, add a new part and take the old one out. The one that you make an app with also stands in [the name of its repository](repositories.md#how-they-are-called).', '',
      '## Parts that run', '', 'Ask: who starts the work?', '', ...table(['Type', 'Who starts the work', 'It gets'], rows(runs)),
      '## What it keeps', '', ...table(['Type', 'For', 'Good to know'], rows(keeps)),
      '## Sizes', '', 'You choose a word and never a number. A part may take more computing time than this while nobody else needs it, but never more memory.', '',
      ...table(['Size', 'Computing time', 'Memory of a part', 'Memory of a database'], Object.keys(sizes('api', 'cpu')).map(size => [code(size), cpu(sizes('api', 'cpu')[size]!), memory(sizes('api', 'memory')[size]!), memory(sizes('database', 'memory')[size]!)])),
      '## If you write nothing else', '', 'Everything is `small`. Development and staging have one copy, production has two. A `job` has no copies: it runs once each time.', '',
      `Every key of the file, with what it takes, stands in the contract [app.yaml](../schemas/app-file/v1/index.md).`, '',
      '## Which version is new today', '', 'A new app begins with these. An app that exists moves when its team takes a new line in its `ci.yml`, and not before.', '',
      ...table(['Type', 'Version', 'What stands behind it'], behind.map(({ type, version, file }) => [code(type), version, `[${file.slice('types/'.length)}](https://github.com/pavedroads/platform-archetypes/blob/main/${file})`]))].join('\n')
  }
}

// ---------------------------------------------------------------- images
async function images(): Promise<Page> {
  const files = await onMain('platform-images')
  const cards = Object.entries(files).filter(([file]) => /^[a-z0-9-]+\.yaml$/.test(file)).map(([, text]) => parse(text, { schema: 'failsafe' }) as Record<string, string>)
  const uses = { base: 'Your app may stand on these', tool: 'Tools of ours', 'as-is': 'Programs that run as they come' } as Record<string, string>
  const row = (card: Record<string, string>) => [`[${card.name}](https://github.com/pavedroads/platform-images/blob/main/${card.name}.yaml)`, card.purpose ?? '', card.ends ?? '']
  return {
    file: 'look-up/images.md', kind: 'look-up', title: 'Images', says: 'The images of others that we use: copied, looked at and signed by us.', needs: [], madeFrom: { repository: 'platform-images', file: 'LIST.md' },
    body: ['# Images', '', 'Each image of others that runs here has a card: who makes it, who signs it, and the month in which it ends.', '',
      ...Object.entries(uses).flatMap(([use, title]) => { const some = cards.filter(card => card.use === use); return some.length ? [`## ${title}`, '', ...table(['Image', 'What it is for', 'Ends'], some.map(row))] : [] }),
      'You miss one? [Tell us](https://github.com/pavedroads/handbook/issues/new?template=wish.yml) who would use it, and how often.', ''].join('\n')
  }
}

// ---------------------------------------------------------------- facts on pages that people write
const placeWords: Record<string, string> = { 'pull-request': 'the pull request', staging: 'staging', release: 'before a release', start: 'each start of a program', 'while-it-runs': 'while it runs', 'every-day': 'every day' }
const limitWords: Record<string, string> = { people: 'People for a change', attacked: 'A flaw that attackers use', serious: 'A serious flaw' }

function ruleFacts(card: any): string[] {
  const limits = Object.entries(card.limits ?? {}).map(([name, value]) => [limitWords[name] ?? sentence(name.replaceAll('-', ' ')).replace(/\.$/, ''), typeof value === 'object' ? Object.entries(value as object).map(([tier, one]) => `${tier}: ${one}`).join(', ') : `${value}`])
  return table(['On its card', 'It says'], [['**The rule**', `${card.says}.`], ...limits, ['Checked', (card.checked as string[]).map(place => placeWords[place] ?? place).join(', ')], ['Helps with', (card.helpsWith ?? []).join(', ')], ['The card and its test', `[${card.name}.yaml](https://github.com/pavedroads/security-guardrails/blob/main/rules/${card.name}.yaml), [${card.test}](https://github.com/pavedroads/security-guardrails/blob/main/${card.test})`]])
}
function pathFacts(card: any): string[] {
  return table(['The promise', 'What it says'], [['**We promise**', `${sentence(card.wePromise.result)} Within ${card.wePromise.within}. That is a goal, until the page can say how often it was kept`], ['You give', card.youGive.join(', ')], ['For', card.covers.map(code).join(', ')], ['To undo it', card.undo.includes('`') ? sentence(card.undo) : code(card.undo)], ['The contract', `[version ${card.version}](https://github.com/pavedroads/platform-archetypes/blob/main/paths/${card.name}.yaml)`]])
}

/** Puts the facts of a card where a page asks for them: <!-- facts: security-guardrails/rules/sec-04.yaml -->. */
export async function withFacts(page: Page): Promise<Page> {
  const wanted = /^<!-- facts: ([\w-]+)\/(\S+) -->$/m.exec(page.body)
  if (!wanted) return page
  const [line, repository, file] = wanted as unknown as [string, string, string]
  const text = (await onMain(repository) as Files)[file]
  if (!text) {
    if (repository === 'security-guardrails') throw new Error(`docs/${page.file} shows ${repository}/${file}, and there is no such file on main`)
    console.log(`${addressOf(page.file)} goes out without its table: ${repository}/${file} is not on main yet`)
    return { ...page, body: page.body.replace(`${line}\n\n`, '') }
  }
  const card = parse(text, { schema: 'failsafe' })
  return { ...page, body: page.body.replace(line, (card.kind === 'Rule' ? ruleFacts(card) : pathFacts(card)).join('\n').trimEnd()) }
}

export const lists = async (things: Things): Promise<Page[]> => [commandPage(await commandList(), things), exitCodes(), addresses(), await types(), await repositories(), await images()]
