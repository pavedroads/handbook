// Wikis for a test: a folder with a repository for each team, and with the lines of org that name them.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

/** What one commit changes: a file and what is in it. Nothing in it means that the file goes. */
export type Commit = Record<string, string | Buffer | undefined>

const git = (folder: string, ...words: string[]) => execFileSync('git', words, { cwd: folder, stdio: 'pipe', encoding: 'utf8', env: { PATH: process.env.PATH, HOME: '/nowhere', GIT_AUTHOR_NAME: 'Test', GIT_AUTHOR_EMAIL: 'test@example.invalid', GIT_COMMITTER_NAME: 'Test', GIT_COMMITTER_EMAIL: 'test@example.invalid', GIT_AUTHOR_DATE: '2026-12-20T10:00:00Z', GIT_COMMITTER_DATE: '2026-12-20T10:00:00Z' } })

/** `ended` names the day on which a team ended. A team without commits has no repository that we could read. */
export function wikis(teams: Record<string, Commit[]>, ended: Record<string, string> = {}): { folder: string, commit: (team: string, back?: number) => string, remove: () => void } {
  const folder = mkdtempSync(join(tmpdir(), 'handbook-wikis-'))
  for (const [team, commits] of Object.entries(teams)) {
    if (!commits.length) continue
    const work = join(folder, team)
    mkdirSync(work)
    git(work, 'init', '-q', '-b', 'main')
    for (const [i, files] of commits.entries()) {
      for (const [file, inside] of Object.entries(files)) {
        if (inside === undefined) { rmSync(join(work, file)); continue }
        mkdirSync(dirname(join(work, file)), { recursive: true })
        writeFileSync(join(work, file), inside)
      }
      git(work, 'add', '-A'); git(work, 'commit', '-q', '--allow-empty', '-m', `Change ${i + 1}`)
    }
    git(folder, 'clone', '-q', '--bare', work, `team-${team}.git`)
  }
  const line = (team: string) => ended[team] ? `team-${team}: {team: ${team}, retired: ${ended[team]}}` : `team-${team}: ${team}`
  writeFileSync(join(folder, 'org.json'), JSON.stringify({
    'repositories.yaml': `${Object.keys(teams).map(line).join('\n')}\nhandbook: platform\n`,
    ...Object.fromEntries(Object.keys(teams).filter(team => !ended[team]).map(team => [`teams/${team}.yaml`, `name: ${team}\npurpose: What ${team} does\n`]))
  }))
  return { folder, commit: (team, back = 0) => git(join(folder, team), 'rev-parse', `HEAD~${back}`).trim(), remove: () => rmSync(folder, { recursive: true, force: true }) }
}

/** Every tag of a page with its attributes, cut where a browser cuts them. */
export function* tags(html: string): Generator<{ tag: string, attributes: Map<string, string> }> {
  const start = /<(?:!--[\s\S]*?(?:-->|$)|([a-z][^\s/>]*))/gi
  for (let found = start.exec(html); found; found = start.exec(html)) {
    if (!found[1]) continue
    const tag = found[1].toLowerCase(), attributes = new Map<string, string>(), next = /[\s/]*(?:(>)|([^\s/>][^\s/>=]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]*)))?)/gy
    next.lastIndex = start.lastIndex
    for (let one = next.exec(html); one; one = next.exec(html)) {
      start.lastIndex = next.lastIndex
      if (one[1]) break
      attributes.set(one[2]!.toLowerCase(), one[3] ?? one[4] ?? one[5] ?? '')
    }
    // Inside a program, a style or a title nothing else begins until it ends.
    if (/^(script|style|title|textarea)$/.test(tag)) start.lastIndex = html.toLowerCase().indexOf(`</${tag}`, start.lastIndex) + 1 || html.length
    yield { tag, attributes }
  }
}
