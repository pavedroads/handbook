// What the other repositories have on main right now. Pages about their files are made from it each time the site is built.
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import { unpack } from '@pavedroads/specs'

export type Files = Record<string, string>
const kept = join(import.meta.dirname, '../.from')

/** All files of one repository. A copy younger than ten minutes will do, so that ten builds in a row ask GitHub once. */
export async function onMain(repository: string): Promise<Files> {
  const copy = join(kept, `${repository}.tar.gz`)
  if (!existsSync(copy) || Date.now() - statSync(copy).mtimeMs > 600_000) {
    const packed = await get(`https://codeload.github.com/pavedroads/${repository}/tar.gz/refs/heads/main`)
    mkdirSync(kept, { recursive: true })
    writeFileSync(`${copy}.${process.pid}`, packed)
    renameSync(`${copy}.${process.pid}`, copy)
  }
  return unpack(readFileSync(copy))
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

async function get(address: string): Promise<Uint8Array> {
  let trouble = ''
  for (const wait of [0, 1000, 4000]) {
    await new Promise(done => setTimeout(done, wait))
    const answer = await fetch(address, { signal: AbortSignal.timeout(20_000) }).catch(() => undefined)
    if (answer?.ok) return new Uint8Array(await answer.arrayBuffer())
    trouble = answer ? `GitHub answered ${answer.status}` : 'GitHub did not answer'
  }
  throw new Error(`We could not read ${address}: ${trouble}. Nothing is wrong with your change. Try again in a minute.`)
}
