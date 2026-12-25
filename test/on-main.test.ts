// What GitHub sends can be broken. Then we ask again, say what happened, and never keep it.
import assert from 'node:assert/strict'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, type TestContext } from 'node:test'
import { onMain } from '../site/on-main.ts'

await onMain('specs')
const good = readFileSync(join(import.meta.dirname, '../.from/specs.tar.gz')), page = Buffer.from('<html>We are busy</html>'), half = good.subarray(0, good.length / 2)

/** Plays GitHub: the first question gets the first answer, and the last answer stays. */
async function played(t: TestContext, answers: Buffer[]) {
  const folder = mkdtempSync(join(tmpdir(), 'handbook-from-')), asked: string[] = []
  const server = createServer((request, answer) => { asked.push(request.url!); answer.end(answers[Math.min(asked.length, answers.length) - 1]) })
  await new Promise<void>(done => server.listen(0, '127.0.0.1', done))
  t.after(() => { server.close(); rmSync(folder, { recursive: true, force: true }) })
  return { asked, folder, read: () => onMain('specs', { from: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, folder, waits: [0, 1, 1] }) }
}

test('a page in place of an archive, then half an archive, then the whole one: nobody notices', async t => {
  const { asked, folder, read } = await played(t, [page, half, good])
  assert.ok((await read())['README.md'])
  assert.deepEqual(asked, Array(3).fill('/specs/tar.gz/refs/heads/main'))
  assert.deepEqual(readFileSync(join(folder, 'specs.tar.gz')), good)
  await read()
  assert.equal(asked.length, 3, 'a good copy is kept, and nobody asks again')
})

test('never a whole one: the sentence names the repository, and nothing is kept', async t => {
  for (const answer of [page, half]) {
    const { folder, read } = await played(t, [answer])
    await assert.rejects(read, { message: 'We could not read specs as it stands on GitHub: GitHub sent something that is no whole archive. Nothing is wrong with your change. Try again in a minute.' })
    assert.deepEqual(readdirSync(folder), [])
  }
})

test('a broken copy from before is fetched again', async t => {
  const { asked, folder, read } = await played(t, [good])
  writeFileSync(join(folder, 'specs.tar.gz'), page)
  assert.ok((await read())['README.md'])
  assert.equal(asked.length, 1)
})
