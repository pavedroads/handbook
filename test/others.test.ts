// Our other repositories lead people here: a refusal, an alarm, a front page. Each address that they name has to have a page.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appOf } from '@pavedroads/specs/words'
import { parse } from 'yaml'
import { made } from '../site/made.ts'
import { onMain } from '../site/on-main.ts'
import { addressOf, readPages } from '../site/pages.ts'
import { readRuns } from '../site/runs.ts'

const named = /(?:pavedroads\.dev|pavedroads\.github\.io\/handbook)(\/(?:alarms|decisions|do|evidence|learn|look-up|no|paths|rules|schemas|understand)(?:\/[a-z0-9-]+)*(?:\.schema\.json)?)/g

test('every address that another repository of ours names has a page', async () => {
  const { pages, files } = await made(readRuns())
  const there = new Set([...[...readPages('docs'), ...pages].map(page => addressOf(page.file)), ...[...files.keys()].map(file => `/${file}`)].map(address => address.replace(/\/$/, '')))
  const list = parse((await onMain('org'))['repositories.yaml']!) as Record<string, { visibility?: string, retired?: string }>
  // A practice app is there to try things out, so a wrong address in one is nobody's mistake. And a team changes its wiki without us: a link there that leads nowhere is named in the run of the site.
  const open = Object.entries(list).filter(([name, { visibility, retired }]) => name !== 'handbook' && !/^(practice|team)-/.test(appOf(name) ?? name) && visibility !== 'private' && !retired).map(([name]) => name)
  const found = (await Promise.all(open.map(async name => Object.entries(await onMain(name).catch(notYet)).filter(([file]) => !/(^|\/)tests?\//.test(file)).flatMap(([file, text]) => [...text.matchAll(named)].map(([, address]) => ({ address: address!, by: `${name}/${file}` })))))).flat()
  assert.ok(found.length > 20, 'the pattern still finds what others write')
  const lost = Map.groupBy(found.filter(({ address }) => !there.has(address)), ({ address }) => address)
  assert.deepEqual([...lost].map(([address, all]) => `${address} is named in ${all.map(({ by }) => by).slice(0, 3).join(', ')}`), [])
})

/** Its line in `org` comes first, and the repository a little later. Until then it leads nobody anywhere. */
const notYet = (error: Error) => { if (error.message.includes('answered 404')) return {}; throw error }
