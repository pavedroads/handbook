// The page about Pave's API, made from its description in specs. The description itself lies beside it, for programs.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { calls, description, examplesOf, follow, formOf, nameOfForm, type Call } from '@pavedroads/specs/api'
import { cell, specs, tablesOfSchema } from './contracts.ts'
import type { Page } from './pages.ts'

const who: Record<string, string> = {
  everybody: 'everybody, without a pass', person: 'everybody of ours', guest: 'a guest too', team: 'an engineer or an approver of the team', 'on-call': 'whoever is on call', approver: 'an approver', security: 'Security', agent: 'an agent',
  'pave-approval': 'the approval machine', letterbox: 'a letterbox'
}
const place = ({ method, path }: Call) => `${method} ${path}`
const link = (call: Call) => place(call).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')

function section(call: Call): string[] {
  const { summary, 'x-who': may, 'x-command': command, 'x-again': again, requestBody, responses } = call.operation
  const form = requestBody && nameOfForm(requestBody.content['application/json'].schema), asks = form ? examplesIn(requestBody.content['application/json'].examples) : []
  const no = examplesOf(call.operation).filter(({ status, value }) => status === 422 && value.message)
  return [
    `### \`${place(call)}\` { #${link(call)} }`, '', summary, '',
    `Who may: ${(may as string[]).map(one => who[one] ?? one).join(', ')}.${command ? ` In the command: \`${command}\`.` : ''}${again ? ' In production it wants your key once more.' : ''}`, '',
    ...(form ? [...tablesOfSchema(formOf(form), '', '**What you send**').slice(0, -1), ''] : []),
    ...asks.slice(0, 1).flatMap(value => ['```json', JSON.stringify(value, null, 2), '```', '']),
    ...(Object.keys(responses).length ? ['**What comes back**', '', '| Code | It means |', '|---|---|', ...Object.entries<any>(responses).map(([code, answer]) => `| \`${code}\` | ${cell(follow(answer).description.split('\n')[0])} |`), ''] : []),
    ...(no.length ? ['**When a rule says no**', '', ...no.map(({ value }) => `- "${cell(value.message)}"`), ''] : [])
  ]
}
const examplesIn = (examples: Record<string, { value?: unknown }> = {}) => Object.values(examples).map(({ value }) => value).filter(Boolean)

export function apiPage(): { page: Page, files: Map<string, string> } {
  const folder = join(specs, 'api'), files = new Map([['api/pave-v1.yaml', readFileSync(join(folder, 'pave-v1.yaml'), 'utf8')]])
  for (const name of readdirSync(join(folder, 'examples'))) files.set(`api/examples/${name}`, readFileSync(join(folder, 'examples', name), 'utf8'))
  const { info, tags } = description, of = (tag: string) => calls.filter(({ operation }) => operation.tags?.includes(tag))
  const lost = calls.filter(({ operation }) => !tags.some(({ name }: { name: string }) => operation.tags?.includes(name)))
  if (lost.length) throw new Error(`These calls of Pave stand under no heading: ${lost.map(place).join(', ')}`)
  const body = [
    '# Pave\'s API', '', info.summary, '', info.description.trim(), '',
    '## Try it without the platform', '', 'A small program in [specs](https://github.com/pavedroads/specs) plays Pave from the examples on this page. It needs Node 24 or newer:', '',
    '```console', '$ git clone https://github.com/pavedroads/specs && cd specs', '$ npm ci --ignore-scripts', '$ node stand-in/pave.js 7091', '```', '', 'In a second terminal. The name is the pass:', '',
    '```console', '$ curl -H "Authorization: Bearer leila-haddad" http://127.0.0.1:7091/v1/apps/refunds', '```', '',
    ...tags.flatMap(({ name, description: says }: { name: string, description: string }) => [
      `## ${name[0]!.toUpperCase()}${name.slice(1)}`, '', says, '', '| Call | What it is for |', '|---|---|', ...of(name).map(call => `| [\`${place(call)}\`](#${link(call)}) | ${cell(call.operation.summary)} |`), '', ...of(name).flatMap(section)
    ]),
    '## For programs', '', 'The same in the form OpenAPI 3.1: [pave-v1.yaml](../api/pave-v1.yaml).', ''
  ]
  return { page: { file: 'look-up/api.md', kind: 'look-up', title: 'Pave\'s API', says: 'Every call of Pave: who may make it, what you send, and what comes back.', needs: [], madeFrom: { repository: 'specs', file: 'api/pave-v1.yaml' }, body: body.join('\n') }, files }
}
