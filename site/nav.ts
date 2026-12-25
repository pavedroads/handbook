// The list of pages at the side. docs/nav.yaml holds the order. An entry that ends with / stands for all other pages of that folder.
import { parse } from 'yaml'
import type { Page } from './pages.ts'

export type Entry = string | { [title: string]: Entry | Entry[] }

export function nav(text: string, pages: Page[]): Entry[] {
  const byFile = new Map(pages.map(page => [page.file, page]))
  const used = new Set<string>()
  const named = JSON.stringify(parse(text))

  const walk = (entry: Entry): Entry[] => {
    if (typeof entry === 'string') {
      if (!entry.endsWith('/')) {
        if (!byFile.has(entry)) throw new Error(`docs/nav.yaml names ${entry}, and there is no such page`)
        used.add(entry)
        return [entry]
      }
      const found = pages.filter(page => page.file.startsWith(entry) && !named.includes(`"${page.file}"`))
      if (!found.length) throw new Error(`docs/nav.yaml names the folder ${entry}, and it has no page of its own`)
      found.forEach(page => used.add(page.file))
      return found.sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true })).map(page => page.file)
    }
    return Object.entries(entry).map(([title, inside]) => ({ [title]: Array.isArray(inside) ? inside.flatMap(walk) : walk(inside).length === 1 ? walk(inside)[0]! : walk(inside) }))
  }
  const list = (parse(text) as Entry[]).flatMap(walk)
  const lost = pages.filter(page => !used.has(page.file)).map(page => page.file)
  if (lost.length) throw new Error(`Nobody finds these pages, because docs/nav.yaml does not name them: ${lost.join(', ')}`)
  return list
}

export function toToml(value: Entry | Entry[]): string {
  if (typeof value === 'string') return JSON.stringify(value)
  if (Array.isArray(value)) return `[${value.map(toToml).join(', ')}]`
  return `{ ${Object.entries(value).map(([title, inside]) => `${JSON.stringify(title)} = ${toToml(inside)}`).join(', ')} }`
}
