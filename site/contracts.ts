// A page for each contract in specs: every key of the file, an example, and what people get wrong. Its schema lies beside it, for programs.
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kindOfPlace, readCompany, words } from '@pavedroads/specs'
import { appOf } from '@pavedroads/specs/words'
import { parse } from 'yaml'
import { plain, type Page } from './pages.ts'

type Schema = Record<string, any>
/** A schema, the file it stands in, and the whole document that a "#" in it speaks of. */
type At = { schema: Schema, file: string, whole: Schema }
type Table = { title: string, about?: string, rows: string[], notes: string[] }

/** Where the package of specs lies. */
export const specs = dirname(fileURLToPath(import.meta.resolve('@pavedroads/specs')))
const folder = join(specs, 'contracts')
const read = (file: string): Schema => JSON.parse(readFileSync(file, 'utf8'))

/** What each contract is called on its page, and why somebody opens it. A contract without a line here is refused, so none is forgotten. */
const titles: Record<string, [string, string]> = {
  'app-file': ['app.yaml', 'What a team writes about its app.'],
  'team-file': ['The file of a team', 'Who is in a team, and who may do what.'],
  'cell-file': ['The file of a cell', 'Everything about one app in one environment. Pave writes it, and nobody else.'],
  'partner-and-exception': ['Partners and exceptions', 'Which company an app may call, and which rule may wait for a while.'],
  'rule-card': ['The card of a rule', 'One rule of Security: what it says, why, and where it is checked.'],
  'path-contract': ['The contract of a golden path', 'What a path asks, what it promises, and how to undo it.'],
  'image-file': ['The card of an image', 'An image of others that we copy, check and sign.'],
  'agent-card': ['The card of an agent', 'Who answers for an agent, what it may do and when it ends.'],
  'run-record': ['The run record', 'Who asked, who agreed, and what came out.'],
  'pave-api': ["Pave's API", 'What a workflow asks Pave for.'],
  'org-lists': ['The lists in org', 'Accounts, guests, repositories, who is on call, and the strong accounts.'],
  'guardrails-lists': ['The lists in security-guardrails', 'Blocked images, and the versions of the shared build that count.'],
  'golden-paths-lists': ['The list in platform-golden-paths', 'Which version of each type belongs together.'],
  common: ['Small forms that others share', 'Names, days, times and numbers.'],
  evidence: ['Signed statements', 'What the signatures say. Each one has a page of its own.'],
  release: ['A release in the cluster', 'How the programs of Pave hand a release to each other.']
}

export const contracts = () => readdirSync(folder).filter(name => readdirSync(join(folder, name)).includes('v1')).sort()

/** Follows "$ref" to where the words stand. What stands beside it wins. */
function follow({ schema, file, whole }: At): At {
  if (!schema.$ref) return { schema, file, whole }
  const [to, place] = schema.$ref.split('#') as [string, string]
  const there = to ? join(dirname(file), to) : file, all = to ? read(there) : whole
  const found = place.split('/').slice(1).reduce((at: Schema, key) => at[key], all)
  const { $ref, ...own } = schema
  const deeper = follow({ schema: found, file: there, whole: all })
  return { ...deeper, schema: { ...deeper.schema, ...own } }
}

const code = (text: unknown) => `\`${String(text)}\``
/** Words of a contract inside a table. Whatever has the look of YAML becomes code, and no letter of it is read as Markdown. */
export const cell = (text: string) => text.replaceAll('\n', ' ').split(/(`[^`]*`)/).map(part => part.startsWith('`') ? part
  : part.replace(/\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}|\[[^\]]*\]/g, code).split(/(`[^`]*`)/).map(one => one.startsWith('`') ? one : one.replace(/[*_\\]/g, '\\$&').replaceAll('<', '&lt;')).join('')).join('').replaceAll('|', '\\|')

/** The answer for a mistake holds what is right: "{key} takes a share, such as 99.9%." becomes "a share, such as 99.9%". */
const fromSay = (say: string, key: string) => say.replaceAll('{key}', key).replace(/^\S+ takes /, '').replace(/^[\w{}./-]+: /, '').replace(/^write /, '').replace(/\.$/, '').replaceAll('{value}', '...')

function takes(at: At, key: string): string {
  const { schema, ...where } = follow(at)
  if ('const' in schema) return code(schema.const)
  if (schema.enum) return schema.enum.map(code).join(', ')
  if (schema.items && !schema.say) return `a list: ${takes({ schema: schema.items, ...where }, key)}`
  if (schema.say) return fromSay(schema.say, key)
  if (schema.if || schema.oneOf || schema.anyOf) return 'one value, or one for each tier'
  if (schema.properties || schema.additionalProperties) return 'more keys, see below'
  if (schema.type === 'boolean') return '`true` or `false`'
  if (schema.type === 'integer' || schema.type === 'number') return 'a number'
  return schema.pattern ? `text of the form ${code(schema.pattern)}` : 'text'
}

/** components.NAME with the type api, one step deeper: components.NAME.openTo with the type api. */
const below = (title: string, key: string) => {
  const [place, type] = title.split(' with the type ')
  return `${place ? `${place}.` : ''}${key}${type ? ` with the type ${type}` : ''}`
}

/** The types that a block is about. In the file of a cell a type has its version behind it, so there the contract asks for "^(api|web) ". */
const typesOf = (type: Schema): string[] => type.const ? [type.const] : type.enum ?? type.pattern.replace(/[^a-z|]/g, '').split('|')

/** One table for the file itself, and one for each block inside it. */
function tables(at: At, title: string, out: Table[] = [], seen = new Set<string>()): Table[] {
  const { schema, ...where } = follow(at)
  const mark = `${where.file}#${JSON.stringify(schema).slice(0, 400)}`
  if (seen.has(mark)) return out
  seen.add(mark)
  const must = new Set<string>(schema.required ?? [])
  const inside: [At, string][] = []
  const properties = Object.entries<Schema>(schema.properties ?? {}).filter(([, value]) => value && typeof value === 'object')
  if (properties.length || schema.allOf) {
    const table: Table = { title, about: schema.description, rows: [], notes: [] }
    for (const [key, value] of properties) {
      const own = follow({ schema: value, ...where })
      table.rows.push(`| ${code(key)} | ${must.has(key) ? 'yes' : ''} | ${cell(own.schema.description ?? '')} | ${cell(takes({ schema: value, ...where }, key))} |`)
      if (own.schema.properties || typeof own.schema.additionalProperties === 'object' || own.schema.items?.properties || own.schema.items?.$ref) inside.push([own, below(title, key)])
    }
    out.push(table)
    for (const { if: when, then } of schema.allOf ?? []) {
      const type = when?.properties?.type, which = type ? typesOf(type).map(code).join(' or ') : ''
      const rest = then && follow({ schema: then, ...where })
      if (!which || !rest) continue
      if (rest.schema.properties && Object.values<Schema>(rest.schema.properties).some(value => value.description || value.$ref)) tables(rest, `${title} with the type ${which.replaceAll('`', '')}`, out, seen)
      if (rest.schema.required) table.notes.push(`With the type ${which} these have to be there too: ${rest.schema.required.map(code).join(', ')}.`)
    }
  }
  if (typeof schema.additionalProperties === 'object') {
    const own = follow({ schema: schema.additionalProperties, ...where })
    if (own.schema.properties || own.schema.allOf) inside.push([own, below(title, 'NAME')])
  }
  if (schema.items && typeof schema.items === 'object') {
    const own = follow({ schema: schema.items, ...where })
    if (own.schema.properties) inside.push([own, title ? `${title}, each entry` : 'ENTRY'])
  }
  for (const [own, name] of inside) tables(own, name, out, seen)
  return out
}

const show = ({ title, about, rows, notes }: Table, top: string) => [
  title ? `### ${title.split(' ').map((word, i) => i === 0 ? code(word) : word).join(' ')}` : `### ${top}`, '', ...(about ? [cell(about), ''] : []),
  ...(rows.length ? ['| Key | Must be there | What it is | It takes |', '|---|---|---|---|', ...rows, ''] : []), ...notes.flatMap(note => [note, ''])
]

/** The tables of one schema, or of one part of it, below a heading. */
export function tablesOf(file: string, part: string, heading: string): string[] {
  const whole = read(join(specs, file))
  return tablesOfSchema(whole, part, `## ${heading}`, join(specs, file))
}

/** The same for a schema that stands in no file of its own, such as one of Pave's API. */
export function tablesOfSchema(whole: Schema, part: string, heading: string, file = ''): string[] {
  const [first, ...rest] = tables({ schema: part ? { $ref: `#/$defs/${part}` } : whole, file, whole }, '')
  return [heading, '', ...(first ? show({ ...first, about: undefined }, '').slice(2) : []), ...rest.flatMap(table => show(table, ''))]
}

/** The first good file of each kind in the example company. */
function examples(contract: string): [string, string][] {
  const found = new Map<string, [string, string]>()
  for (const [file, text] of Object.entries(readCompany(join(specs, 'company')))) {
    const kind = kindOfPlace(file)?.kind
    if (!kind || found.has(kind)) continue
    const home = (words.kinds as Record<string, string>)[kind] ?? (file.startsWith('org/') ? 'org-lists' : file.startsWith('security-guardrails/') ? 'guardrails-lists' : 'golden-paths-lists')
    if (home === contract) found.set(kind, [file, text])
  }
  return [...found.values()]
}

/** The app.yaml of an app in the example company. Its folder has the name of the repository. */
export function fileOfApp(app: string): [file: string, text: string] {
  const found = Object.entries(readCompany(join(specs, 'company'))).find(([file]) => file.endsWith('/app.yaml') && appOf(file.split('/')[0]!) === app)
  if (!found) throw new Error(`The example company in specs has no app called ${app}`)
  return found
}

/** For an example of app.yaml we take refunds, because all pages speak of it. */
function best(contract: string): [string, string][] {
  if (contract !== 'app-file') return examples(contract)
  return [fileOfApp('refunds')]
}

// Examples and mistakes stay out of the search. Whoever looks for "payout file" wants the page that helps, not the tenth example that names it.
function page(contract: string): Page {
  const [title, says] = titles[contract] ?? []
  if (!title || !says) throw new Error(`The contract ${contract} of specs has no title for its page. Add it to site/contracts.ts.`)
  const home = join(folder, contract, 'v1')
  const files = readdirSync(home).filter(name => name.endsWith('.schema.json')).sort()
  const body = [`# ${title}`, '', says, '']
  const shown = best(contract)
  if (shown.length) body.push('## Example { data-search-exclude }', '', ...shown.flatMap(([file, text]) => [`From the invented company, \`${file}\`:`, '', '```yaml', text.trimEnd(), '```', '']))
  for (const name of files) {
    const schema = read(join(home, name))
    if (schema.description && files.length > 1) body.push(`## ${schema.title}`, '', plain(schema.description), '')
    else body.push('## Every key', '', ...(schema.description ? [plain(schema.description), ''] : []))
    if (contract === 'common') {
      body.push('| Form | It takes |', '|---|---|', ...Object.keys(schema.$defs).map(key => `| ${code(key)} | ${cell(takes({ schema: { $ref: `#/$defs/${key}` }, file: join(home, name), whole: schema }, key))} |`), '')
      continue
    }
    const all = tables({ schema, file: join(home, name), whole: schema }, '')
    if (all[0] && !all[0].title) delete all[0].about
    body.push(...all.flatMap(table => show(table, 'At the top of the file')))
  }
  const wrong = readdirSync(home).includes('mistakes.yaml') ? (parse(readFileSync(join(home, 'mistakes.yaml'), 'utf8')) as { what: string, says?: string[] }[]).filter(one => one.says?.length) : []
  if (wrong.length) body.push('## What people get wrong { data-search-exclude }', '', 'Each of these is a test. The answer comes with the line.', '', '| What somebody wrote | What they read |', '|---|---|', ...wrong.map(({ what, says = [] }) => `| ${cell(what)} | ${cell(says.map(one => one.replace(/^line \d+: /, '')).join(' '))} |`), '')
  body.push('## For programs', '', `The same as JSON Schema: ${files.map(name => `[${name}](${name})`).join(', ')}. The address of this page does not change while the version is \`v1\`.`, '')
  return { file: `schemas/${contract}/v1/index.md`, kind: 'look-up', title, says, needs: [], madeFrom: { repository: 'specs', file: `contracts/${contract}/v1/${files[0] ?? ''}` }, body: body.join('\n') }
}

export function contractPages(): { pages: Page[], files: Map<string, string> } {
  const all = contracts().filter(name => name !== 'evidence')
  const files = new Map<string, string>()
  for (const name of contracts()) for (const file of readdirSync(join(folder, name, 'v1'))) if (file.endsWith('.schema.json')) files.set(`schemas/${name}/v1/${file}`, readFileSync(join(folder, name, 'v1', file), 'utf8'))
  const list: Page = {
    file: 'schemas/index.md', kind: 'look-up', title: 'The contracts', says: 'How each file looks, key by key. Made from the repository specs.', needs: [], madeFrom: { repository: 'specs', file: 'README.md' },
    body: ['# The contracts', '', 'What two repositories agree on stands in [specs](https://github.com/pavedroads/specs) and nowhere else. These pages are made from there.', '',
      '| Contract | What it is |', '|---|---|', ...all.map(name => `| [${titles[name]![0]}](${name}/v1/index.md) | ${titles[name]![1]} |`), ''].join('\n')
  }
  return { pages: [list, ...all.map(page)], files }
}
