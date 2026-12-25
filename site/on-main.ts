// What the other repositories have on main right now. Pages about their files are made from it each time the site is built.
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { unpack } from '@pavedroads/specs'

export type Files = Record<string, string>
const kept = join(import.meta.dirname, '../.from')

/** All files of one repository. A copy younger than ten minutes will do, so that ten builds in a row ask GitHub once. */
export async function onMain(repository: string): Promise<Files> {
  const copy = join(kept, `${repository}.tar.gz`)
  if (!existsSync(copy) || Date.now() - statSync(copy).mtimeMs > 600_000) {
    const packed = await get(`https://codeload.github.com/pavedroads/${repository}/tar.gz/refs/heads/main`)
    mkdirSync(kept, { recursive: true })
    writeFileSync(copy, packed)
  }
  return unpack(readFileSync(copy))
}

/** The same files in a folder, for a program of theirs that we want to run. */
export async function folderOf(repository: string): Promise<string> {
  const folder = join(kept, repository)
  rmSync(folder, { recursive: true, force: true })
  for (const [file, text] of Object.entries(await onMain(repository))) {
    mkdirSync(dirname(join(folder, file)), { recursive: true })
    writeFileSync(join(folder, file), text)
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
