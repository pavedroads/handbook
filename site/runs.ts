// What runs today, from runs.yaml.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'

export type Thing = { name: string, what: string, runs: string | undefined, seen?: string, soFar?: string, leans: string[], words: string[] }
export type Things = Map<string, Thing>

/** 31 February has the right form, and is no day. */
export const isDay = (text: string) => /^\d{4}-\d\d-\d\d$/.test(text) && !Number.isNaN(Date.parse(text)) && new Date(text).toISOString().startsWith(text)

export function readRuns(text = readFileSync(join(import.meta.dirname, '../runs.yaml'), 'utf8'), today = new Date().toISOString().slice(0, 10)): Things {
  const things = parse(text, { schema: 'failsafe' }) as Record<string, { what: string, runs: string, seen?: string, 'so-far'?: string, leans?: string[], words?: string[] }>
  const out: Things = new Map(), wrong = (name: string, says: string) => new Error(`runs.yaml: ${name}: ${says}`)
  for (const [name, { what, runs, seen, 'so-far': soFar, leans = [], words = [] }] of Object.entries(things)) {
    if (runs !== 'no') {
      if (!isDay(runs)) throw wrong(name, `runs is "no" or a day such as 2026-12-26, not ${runs}`)
      if (runs > today) throw wrong(name, `${runs} has not come yet. Write the day on which somebody saw it run`)
      if (!seen) throw wrong(name, `it runs since ${runs}, but nobody wrote how they saw it`)
      if (soFar) throw wrong(name, 'it runs, so "so-far" is over. Write how it was seen into "seen"')
    }
    out.set(name, { name, what, runs: runs === 'no' ? undefined : runs, ...(seen && { seen }), ...(soFar && { soFar }), leans, words })
  }
  for (const { name, leans, words } of out.values()) {
    for (const other of leans) if (!out.has(other)) throw wrong(name, `it leans on ${other}, which is not in the file`)
    for (const word of words) for (const other of out.values()) if (other.name !== name && other.words.includes(word)) throw wrong(name, `${other.name} has the word "${word}" too. It belongs to one of them`)
  }
  return out
}

/** Everything a page leans on: what it names at its top, and what its own words tell. A command that stands on it needs no line at the top, so nobody can forget it. */
export function needsOf({ needs, body }: { needs: string[], body: string }, things: Things): string[] {
  const stands = (word: string) => new RegExp(`(?<![\\w-])${word.replace(/[^\w ]/g, '\\$&')}(?![\\w-])`).test(body)
  return [...new Set([...needs, ...[...things.values()].filter(({ words }) => words.some(stands)).map(({ name }) => name)])]
}

/** Which of these do not run yet, with what they lean on themselves. */
export function missing(needs: string[], things: Things): Thing[] {
  const found: Things = new Map()
  const look = (name: string) => {
    const thing = things.get(name)
    if (!thing) throw new Error(`${name} is not in runs.yaml`)
    if (thing.runs || found.has(name)) return
    found.set(name, thing)
    thing.leans.forEach(look)
  }
  needs.forEach(look)
  return [...found.values()]
}
