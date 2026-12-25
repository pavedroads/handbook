// Builds a whole site with the worst wikis that we could think of. By hand: node test/wikis/worst.ts FOLDER
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { wikis } from './make.ts'
import { attack } from './pages.ts'

/** Gives back what the run says. The site is in the folder `site` below this one. */
export function buildWorst(folder: string): string {
  const { folder: there, remove } = wikis(attack)
  try {
    return execFileSync(process.execPath, ['site/build.ts'], { cwd: join(import.meta.dirname, '../..'), encoding: 'utf8', stdio: 'pipe', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, WIKIS: there, MADE: folder, SITE_URL: 'https://pavedroads.github.io/handbook/', GITHUB_ACTIONS: '', GITHUB_STEP_SUMMARY: '' } })
  } finally { remove() }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(buildWorst(process.argv[2]!))
