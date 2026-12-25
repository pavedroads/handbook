// Builds the site: npm run build. A page of a wiki that stops the reader is taken in its last good version, and then once more. So nothing that a team writes can stop the site of all the others.
import { spawnSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { join } from 'node:path'
import { make, out } from './make.ts'
import type { Note, Source } from './wikis.ts'

const root = join(import.meta.dirname, '..')

function zensical(): { ok: boolean, said: string } {
  const { status, stdout, stderr } = spawnSync(join(root, '.venv/bin/zensical'), ['build', '--clean', '--strict', '--config-file', join(out, 'zensical.toml')], { cwd: root, encoding: 'utf8', env: { ...process.env, PYTHONPATH: join(root, 'site'), PYTHONDONTWRITEBYTECODE: '1' }, maxBuffer: 64 * 1024 * 1024 })
  return { ok: status === 0, said: `${stdout ?? ''}${stderr ?? ''}`.replace(/\x1b\[[0-9;]*m/g, '') }
}

/** One line for the run, and a table on its front page. A team wrote some of these words, so none of them may begin a command of GitHub. */
function tell(notes: Note[]) {
  const line = (text: string) => text.replaceAll('%', '%25').replace(/[\r\n]+/g, ' ')
  for (const { team, file, line: at, says } of notes) console.log(`${process.env.GITHUB_ACTIONS ? '::warning title=A wiki waits for its team::' : ''}${line(`team-${team}${file && `/${file}`}${at ? `, line ${at}` : ''}: ${says}`)}`)
  if (notes.length && process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, ['## What the wikis could not show', '', '| Team | Page | Line | What is wrong |', '|---|---|---|---|', ...notes.map(({ team, file, line: at, says }) => `| ${team} | ${file.replace(/[^\p{L}\p{N} ./-]/gu, '')} | ${at ?? ''} | ${says.replaceAll('|', '\\|')} |`), ''].join('\n'))
}

const bad = new Set<string>()
for (const source of ['git', 'git', 'git', 'site', 'none'] as Source[]) {
  const { notes, wikis } = await make(bad, source), { ok, said } = zensical()
  if (ok) { tell(notes); console.log(said.trim()); process.exit(0) }
  const named = new Set([...said.matchAll(/\b(teams\/[\w./-]+\.md):\d+/g)].map(([, place]) => place)), guests = wikis.filter(({ file }) => named.has(file))
  // Something is wrong with a page of our own. Then the site stays as it is, and the run says why.
  if (!guests.length && (source === 'none' || /[\w-]+\.md:\d+:\d+/.test(said))) { console.error(said); process.exit(1) }
  for (const { file, wiki } of guests) bad.add(`${file} ${wiki!.commit}`)
  console.log(`The site could not be built with the wikis as they are${guests.length ? `, because of ${guests.map(({ file }) => file).join(', ')}` : ''}. Once more, without that.\n${said.slice(0, 2000)}`)
}
process.exit(1)
