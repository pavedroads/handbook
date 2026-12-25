// What the other repositories have on main right now. Pages about their files are made from it each time the site is built.
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import { unpack } from '@pavedroads/specs'

export type Files = Record<string, string>
const kept = join(import.meta.dirname, '../.from')

/** All files of one repository. A copy younger than ten minutes will do, so that ten builds in a row ask GitHub once. `from`, `folder` and `waits` are for a test. */
export async function onMain(repository: string, { from = 'https://codeload.github.com/pavedroads', folder = kept, waits = [0, 1000, 4000] } = {}): Promise<Files> {
  const copy = join(folder, `${repository}.tar.gz`)
  if (existsSync(copy) && Date.now() - statSync(copy).mtimeMs < 600_000) {
    // A copy that is broken is no copy. Then we ask again.
    try { return unpack(readFileSync(copy)) } catch {}
  }
  const { packed, files } = await get(repository, from, waits)
  mkdirSync(folder, { recursive: true })
  writeFileSync(`${copy}.${process.pid}`, packed)
  renameSync(`${copy}.${process.pid}`, copy)
  return files
}

/** The same files in a folder, for a program of theirs that we want to run. Several of us may ask at once, so a folder is put there whole or not at all.
 *  It gets the packages that its own lock file names. With ours it would stop on the day it takes a new one. */
export async function folderOf(repository: string): Promise<string> {
  const files = Object.entries(await onMain(repository))
  const folder = join(kept, `${repository}-${createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0, 12)}`)
  if (existsSync(folder)) return folder
  const mine = `${folder}.${process.pid}`
  for (const [file, text] of files) {
    mkdirSync(dirname(join(mine, file)), { recursive: true })
    writeFileSync(join(mine, file), text)
  }
  if (files.some(([file]) => file === 'package-lock.json')) {
    await promisify(execFile)('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: mine, timeout: 120_000 })
      .catch(error => { throw new Error(`We could not get the packages of ${repository}. Try again in a minute. npm says:\n${error.stderr || error.message}`) })
  }
  try { renameSync(mine, folder) } catch (error) {
    if (!existsSync(folder)) throw error
    rmSync(mine, { recursive: true, force: true })
  }
  return folder
}

/** Only what can be unpacked comes back, so nothing broken is ever kept. */
async function get(repository: string, from: string, waits: number[]): Promise<{ packed: Uint8Array, files: Files }> {
  let trouble = ''
  for (const wait of waits) {
    await new Promise(done => setTimeout(done, wait))
    const answer = await fetch(`${from}/${repository}/tar.gz/refs/heads/main`, { signal: AbortSignal.timeout(20_000) }).catch(() => undefined)
    if (!answer?.ok) { trouble = answer ? `GitHub answered ${answer.status}` : 'GitHub did not answer'; continue }
    try {
      const packed = new Uint8Array(await answer.arrayBuffer())
      return { packed, files: unpack(packed) }
    } catch { trouble = 'GitHub sent something that is no whole archive' }
  }
  throw new Error(`We could not read ${repository} as it stands on GitHub: ${trouble}. Nothing is wrong with your change. Try again in a minute.`)
}
