// The first day, done as its pages say and in their order, with the code that a new app begins with on main of platform-archetypes today.
//   try: run in the app                      a shell runs these lines in the folder of the app
//   try: run in the app, and the last one fails
//   try: written at the end of FILE          the reader types this into a file. Also: written into FILE, above TEXT, or: in place of TEXT
//   try: the app answers at /                the app is started, and answers exactly this
//   try: pave app check answers, with A in place of B
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { createInterface } from 'node:readline'
import { test, type TestContext } from 'node:test'
import { fileURLToPath } from 'node:url'
import { readCompany } from '@pavedroads/specs'
import { appRepository } from '@pavedroads/specs/words'
import { folderOf } from '../site/on-main.ts'
import { readPages } from '../site/pages.ts'
import { examplesOf } from './examples.ts'

/** Pave copies the repository into a folder of the same name. */
const repository = appRepository('api', 'practice-owen')

test('Owen breaks the practice app, and every step of the first morning works with the code of a new app', { timeout: 100_000 }, async t => {
  const [archetypes, pave] = await Promise.all([folderOf('platform-archetypes'), folderOf('platform-cli')])
  const [{ make }, { compared }, { readApp }] = await Promise.all([`${archetypes}/start/make.js`, `${pave}/command/do/check.ts`, `${pave}/command/app-file.ts`].map(file => import(file)))
  const { folder, app, sh } = appOf(t, make({ name: 'practice-owen', owner: 'checkout', purpose: 'To learn how things work here', tier: 'low', data: 'internal', type: 'api', language: 'node' }))
  const company = readCompany(fileURLToPath(new URL('company', import.meta.resolve('@pavedroads/specs'))))
  company['org/repositories.yaml'] += `${repository}: checkout\n`
  const change = (file: string, how: (text: string) => string) => writeFileSync(join(app, file), how(readFileSync(join(app, file), 'utf8')))
  const swap = (text: string, before: string, now: string) => { assert.equal(text.split(before).length, 2, `"${before}" stands there once`); return text.replace(before, () => now) }

  const saw: string[] = []
  for (const { at, how, text } of readPages('docs').filter(({ file }) => file.startsWith('learn/')).flatMap(({ file, body }) => examplesOf(file, body))) {
    const [, end, into, where, words] = /^written (?:at the end of (\S+)|into (\S+), (above|in place of) (.+))$/.exec(how) ?? []
    const [, now, before] = /^pave app check answers, with (.+) in place of (.+)$/.exec(how) ?? []
    if (how.startsWith('run in the app')) {
      const lines = text.split('\n').map(line => line.replace(/^\$ /, '')), last = how.endsWith('fails')
      lines.forEach((line, n) => {
        const { status, out } = sh(line)
        assert.equal(status === 0, !(last && n === lines.length - 1), `${at}: ${line}\n${out}`)
        // Somebody presses "Merge" on GitHub.
        if (line.startsWith('git push')) sh('git push origin HEAD:main')
      })
    } else if (end) change(end, file => `${file}\n${text}\n`)
    else if (into) change(into, file => swap(file, words!, where === 'above' ? `${text}\n  ${words}` : text))
    else if (how.startsWith('the app answers')) assert.equal((await ask(t, app, how.split(' ').at(-1)!)).text, text, at)
    else if (now) {
      const file = swap(readFileSync(join(app, 'app.yaml'), 'utf8'), before!, now)
      const { lines } = compared({ folder: app, file: join(app, 'app.yaml'), text: file, app: readApp(file) }, company)
      assert.equal(text, lines.slice(0, text.split('\n').length).join('\n'), at)
    }
    // What the page says next: "Run npm test again. Now every test is green."
    if (into) saw.push(`${into}: ${sh('npm test').status === 0 ? 'green' : 'red'}, health ${(await ask(t, app, '/health')).status}, hello ${(await ask(t, app, '/hello/Owen')).text}`)
  }
  const hello = 'hello {"message":"Hello, Owen"}'
  assert.deepEqual(saw, [`src/api.ts: green, health 200, ${hello}`, `src/platform/serve.ts: green, health 503, ${hello}`])
  assert.equal((await ask(t, app, '/health')).status, 200, 'it is mended at the end')
  assert.match(sh('git log --format=%s main').out, /^Say that we are ill\nSay hello\n/)
  assert.ok(folder)
})

/** An app in Git, with a stand-in for GitHub beside it. */
function appOf(t: TestContext, files: Map<string, string>) {
  const folder = mkdtempSync(join(tmpdir(), 'first-day-')), app = join(folder, repository)
  t.after(() => rmSync(folder, { recursive: true, force: true }))
  // Without this the tests of the app think that they are a part of ours.
  const { NODE_TEST_CONTEXT, ...rest } = process.env
  const env = { ...rest, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null', GIT_AUTHOR_NAME: 'Owen', GIT_AUTHOR_EMAIL: 'owen@example.com', GIT_COMMITTER_NAME: 'Owen', GIT_COMMITTER_EMAIL: 'owen@example.com' }
  const sh = (line: string) => {
    const { status, stdout, stderr } = spawnSync('sh', ['-c', line], { cwd: line.startsWith('cd ') ? folder : app, env, encoding: 'utf8' })
    return { status, out: stdout + stderr }
  }
  for (const [file, text] of files) {
    mkdirSync(dirname(join(app, file)), { recursive: true })
    writeFileSync(join(app, file), text)
  }
  const { status, out } = sh('git init -q -b main && git add -A && git commit -q -m "Start practice-owen" && git clone -q --bare . ../github.git && git remote add origin ../github.git && git fetch -q && git branch -q -u origin/main && npm ci')
  assert.equal(status, 0, out)
  return { folder, app, sh }
}

/** Starts the app the way the platform does, asks it once, and stops it. */
async function ask(t: TestContext, app: string, path: string): Promise<{ status: number, text: string }> {
  const program = spawn(process.execPath, ['src/main.ts', 'api'], { cwd: app, env: { ...process.env, PORT: '0', LISTEN_ON: '127.0.0.1' }, stdio: ['ignore', 'pipe', 'inherit'] })
  t.after(() => { program.kill('SIGKILL') })
  const [line] = await Promise.race([once(createInterface(program.stdout), 'line'), once(program, 'exit').then(([code]) => { throw new Error(`The app ended with ${code} before it was ready.`) })])
  const answer = await fetch(`http://127.0.0.1:${JSON.parse(line).port}${path}`), text = await answer.text()
  program.kill('SIGKILL')
  return { status: answer.status, text }
}
