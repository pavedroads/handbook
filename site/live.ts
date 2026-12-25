// Asks the site that the world sees: every page, every link on it, and every file for programs, which has to be the one of specs, letter for letter.
//   node site/live.ts https://pavedroads.github.io/handbook
import { fileURLToPath } from 'node:url'
import { apiPage } from './api.ts'
import { contractPages } from './contracts.ts'

type Answer = { status: number, text: string }

/** Asks up to four times, because a new version of the site needs a moment until every computer of GitHub has it. An answer that begins and never ends is no answer. */
async function ask(address: string, good: (answer: Answer) => boolean, waits = [0, 2000, 10_000, 30_000], within = 20_000): Promise<Answer> {
  let answer: Answer = { status: 0, text: '' }
  for (const wait of waits) {
    await new Promise(done => setTimeout(done, wait))
    answer = await fetch(address, { signal: AbortSignal.timeout(within) }).then(async reply => ({ status: reply.status, text: await reply.text() })).catch(() => ({ status: 0, text: '' }))
    if (good(answer)) break
  }
  return answer
}

async function eachOf<T>(list: Iterable<T>, look: (one: T) => Promise<void>, atOnce = 8) {
  const waiting = [...list]
  await Promise.all(Array.from({ length: atOnce }, async () => { for (let one = waiting.shift(); one !== undefined; one = waiting.shift()) await look(one) }))
}

/** Everything that is wrong, as sentences. `strangers`: look at the links that lead away from us too. `teams`: dead links in the wikis. Their teams mend those, and the site is right without them. */
export async function wrongAt(base: string, { strangers = true, waits, within }: { strangers?: boolean, waits?: number[], within?: number } = {}): Promise<{ asked: number, wrong: string[], teams: string[] }> {
  const at = base.replace(/\/*$/, '/'), seen = new Set<string>([at]), away = new Map<string, string>(), wrong: string[] = [], teams: string[] = []
  const ok = ({ status }: Answer) => status === 200, ofTeam = (address: string) => /^teams\/./.test(address.slice(at.length))
  let next = [at]
  while (next.length) {
    const found = new Map<string, string>()
    await eachOf(next, async address => {
      const { status, text } = await ask(address, ok, waits, within)
      if (status !== 200) { wrong.push(`${address} answers ${status || 'nothing'}`); return }
      if (!/<html/i.test(text)) return
      for (const [, link] of text.matchAll(/<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="?([^"\s>]+)/g)) {
        const to = new URL(link!.replaceAll('&amp;', '&'), address)
        to.hash = ''
        if (to.href.startsWith(at)) found.set(to.href, address)
        else if (/^https?:$/.test(to.protocol) && !/\/(edit|issues\/new)\b/.test(to.pathname) && !(away.has(to.href) && ofTeam(address))) away.set(to.href, address)
      }
    })
    next = [...found.keys()].filter(address => !seen.has(address))
    for (const address of next) seen.add(address)
  }
  const files = new Map([...contractPages().files, ...apiPage().files])
  await eachOf(files, async ([file, text]) => {
    const answer = await ask(at + file, ({ text: there }) => there === text, waits, within)
    if (answer.status !== 200) wrong.push(`${at}${file} answers ${answer.status || 'nothing'}`)
    else if (answer.text !== text) wrong.push(`${at}${file} is not the file that specs has`)
  })
  // Somebody else's site may be tired for an hour. Only "there is no such page" counts.
  if (strangers) await eachOf(away, async ([address, page]) => {
    const { status } = await ask(address, () => true, waits, within)
    if (status === 404 || status === 410) (ofTeam(page) ? teams : wrong).push(`${page} leads to ${address}, and there is no such page`)
  }, 4)
  return { asked: seen.size + files.size + (strangers ? away.size : 0), wrong, teams }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { asked, wrong, teams } = await wrongAt(process.argv[2] || 'https://pavedroads.github.io/handbook')
  for (const line of teams) console.log(`${process.env.GITHUB_ACTIONS ? '::warning title=A link in a wiki leads nowhere::' : ''}${line.replaceAll('%', '%25')}`)
  console.log(wrong.length ? wrong.join('\n') : `${asked} addresses, and all of them are right`)
  if (wrong.length) process.exit(1)
}
