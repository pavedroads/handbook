// The 65 questions: what the page says first, and that nobody can write a yes without a test behind it.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { stringify } from 'yaml'
import { counts, questionsPage, readQuestions, withoutLost } from '../site/questions.ts'
import { readRuns } from '../site/runs.ts'

const ours = readQuestions(), { all } = ours
const passed = all.filter(one => one.passed), open = all.filter(one => !one.passed)

/** A file with 65 questions in which A1 looks as the test wants it. */
const withA1 = (a1: Record<string, string | string[]>, more: Record<string, unknown> = {}) => stringify({
  topics: ours.topics, runs: { 'platform-pave': '1' },
  questions: { ...Object.fromEntries(all.map(({ id }) => [id, { question: `${id}?`, answer: 'No.', page: 'index.md', test: 'Look.', passed: 'no', because: 'Not today.' }])), A1: { question: 'A1?', answer: 'Yes.', page: 'index.md', test: 'Look.', ...a1 }, ...more }
})

describe('65 questions, each with a test', () => {
  test('Priya wants to know where we stand', () => {
    const { body } = questionsPage().page, at = (words: string) => { const place = body.indexOf(words); assert.ok(place >= 0, `the page does not say "${words}"`); return place }
    assert.equal(passed.length + open.length, 65)
    const order = [`**${passed.length} of 65 have passed.**`, `## Not passed: ${open.length}`, `## Passed: ${passed.length}`, '## Score your own platform'].map(at)
    assert.deepEqual(order, order.toSorted((a, b) => a - b), 'how many have passed, then the others, then those that passed')
    for (const { id } of open) assert.ok(at(`#### ${id}. `) < order[2]!, `${id} counts as no, so it stands before those that passed`)
    for (const { id } of passed) assert.ok(at(`#### ${id}. `) > order[2]!, `${id} has passed, so it stands behind the others`)
  })

  test('an answer without a test that somebody saw pass counts as no', () => {
    const today = '2026-12-25', refused = (a1: Record<string, string | string[]>, says: RegExp) => assert.throws(() => readQuestions(withA1(a1), today), says)
    refused({ passed: '2026-12-25' }, /A1: it passed on 2026-12-25, but nobody wrote what proves it/)
    refused({ passed: '2026-12-25', seen: 'It answered.' }, /A1: it passed on 2026-12-25, so "needs" has to name what it leans on in runs\.yaml/)
    refused({ passed: 'yes' }, /A1: passed is "no" or a day/)
    refused({ passed: '2026-02-31' }, /A1: passed is "no" or a day/)
    refused({ passed: '2026-12-26', seen: 'It answered.', needs: [] }, /A1: 2026-12-26 has not come yet/)
    refused({ passed: '2026-12-25', in: 'refunds/a.test.ts', needs: [] }, /A1: "runs" names no run of refunds/)
    refused({ passed: '2026-12-25', seen: 'It answered.', needs: [], built: 'Half of it.' }, /A1: it passed on 2026-12-25, so "built" and "because" are over/)
    refused({ passed: 'no' }, /A1: a no needs "built"/)
    refused({ passed: 'no', seen: 'It answered.' }, /A1: it says no, so "in", "seen" and "needs" have no place/)
    assert.throws(() => readQuestions(withA1({ passed: 'no', because: 'x' }, { A8: {} }), today), /A8: there is no such question/)
    assert.throws(() => readQuestions(withA1({ passed: today, seen: 'WORDS', needs: [] }).replace('WORDS', 'It said: yes'), today), /^Error: questions\.yaml: [^]*line \d+[^]*A text with a colon in it needs quotes around it\.$/)

    const no = questionsPage(readQuestions(withA1({ passed: 'no', built: 'It is all there.' }), today)).page.body
    assert.match(no, /\*\*0 of 65 have passed\.\*\*/, 'also when it is built')
    const yes = questionsPage(readQuestions(withA1({ passed: '2026-12-25', seen: 'It answered.', needs: [] }), today)).page.body
    assert.match(yes, /\*\*1 of 65 have passed\.\*\*/, 'one day more, and nothing else has to change')
    assert.match(yes, /\*\*Passed on 25 December 2026:\*\*/)
  })

  test('two pages never say different things: a yes that was seen for real leans on nothing that does not run', () => {
    const things = readRuns(stringify({ create: { what: 'Making an app', runs: 'no', leans: ['pave'] }, pave: { what: 'Pave', runs: '2026-12-25', seen: 'It answered.' } }), '2026-12-25')
    const page = (a1: Record<string, string | string[]>) => questionsPage(readQuestions(withA1({ passed: '2026-12-25', ...a1 }), '2026-12-25'), undefined, things).page.body
    assert.throws(() => page({ seen: 'It answered.', needs: ['create'] }), /questions\.yaml: A1: it says that it was seen for real, and runs\.yaml says that create does not run yet\. One of the two is old/)
    assert.doesNotMatch(page({ seen: 'It answered.', needs: ['pave'] }), /Only a test/)
    assert.match(page({ in: 'platform-pave/api/door.test.ts', needs: ['create', 'pave'] }), /\*\*Only a test, because this does not run yet:\*\* Making an app\./)
    assert.throws(() => page({ in: 'platform-pave/api/door.test.ts', needs: ['creat'] }), /creat is not in runs\.yaml/)
  })

  test('somebody renames a test, or takes it out: the answer counts as no by itself', async () => {
    const file = withA1({ passed: '2026-12-25', test: 'Twice is once', in: 'platform-pave/api/door.test.ts', seen: 'It answered.', needs: [] }), asked: string[] = []
    const on = async (text: string | undefined) => questionsPage(await withoutLost(readQuestions(file, '2026-12-25'), async (...place) => { asked.push(place.join(' ')); return text })).page.body
    assert.match(await on("test('Twice is once', () => {})"), /\*\*1 of 65 have passed\.\*\*/)
    assert.match(await on("test('Twice is one ask', () => {})"), /\*\*0 of 65 have passed\.\*\*[^]*It passed on 25 December 2026\. Today `platform-pave\/api\/door\.test\.ts` holds no test of that name, so this counts as no/)
    assert.match(await on(undefined), /\*\*0 of 65 have passed\.\*\*[^]*`platform-pave\/api\/door\.test\.ts` is gone/)
    assert.deepEqual([...new Set(asked)], ['platform-pave api/door.test.ts'], 'a test by hand lies nowhere, so nobody looks for it')
  })

  test('the list to take home holds all questions, and none of our answers', () => {
    const list = /```markdown\n([^]*?)```/.exec(questionsPage().page.body)![1]!
    for (const { id, question, answer } of all) {
      assert.ok(list.includes(`- [ ] ${id}. ${question}\n`), id)
      assert.ok(!list.includes(answer), `${id}: our answer stands in the list`)
    }
    assert.equal(list.match(/^- \[ \]/gm)!.length, Object.values(counts).reduce((sum, count) => sum + count, 0))
  })
})
