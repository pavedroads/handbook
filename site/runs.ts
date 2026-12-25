// What runs today, from runs.yaml.
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

export type Thing = { name: string, what: string, runs: string | undefined, seen?: string, soFar?: string, leans: string[] }

export function readRuns(file: string): Map<string, Thing> {
  const things = parse(readFileSync(file, 'utf8'), { schema: 'failsafe' }) as Record<string, { what: string, runs: string, seen?: string, 'so-far'?: string, leans?: string[] }>
  const out = new Map<string, Thing>()
  for (const [name, { what, runs, seen, 'so-far': soFar, leans = [] }] of Object.entries(things)) {
    if (runs !== 'no' && !/^\d{4}-\d\d-\d\d$/.test(runs)) throw new Error(`runs.yaml: ${name}: runs is "no" or a day, not ${runs}`)
    if (runs !== 'no' && !seen) throw new Error(`runs.yaml: ${name} runs since ${runs}, but nobody wrote how they saw it`)
    if (runs !== 'no' && soFar) throw new Error(`runs.yaml: ${name} runs, so "so-far" is over. Write how it was seen into "seen"`)
    out.set(name, { name, what, runs: runs === 'no' ? undefined : runs, ...(seen && { seen }), ...(soFar && { soFar }), leans })
  }
  for (const thing of out.values()) for (const other of thing.leans) if (!out.has(other)) throw new Error(`runs.yaml: ${thing.name} leans on ${other}, which is not in the file`)
  return out
}

/** Everything a page needs that does not run yet, with what that leans on. */
export function missing(needs: string[], things: Map<string, Thing>): Thing[] {
  const found = new Map<string, Thing>()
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
