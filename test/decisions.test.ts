import assert from 'node:assert/strict'
import { join } from 'node:path'
import { describe, test } from 'node:test'
import { questions, unanswered } from '../site/decisions.ts'
import { readPages } from '../site/pages.ts'

const pages = readPages(join(import.meta.dirname, '../docs')).filter(page => page.file.startsWith('decisions/') && page.file !== 'decisions/index.md')

describe('One page answers six questions', () => {
  test('Chloe asks why: every yes is given in Pave, and not on GitHub', () => {
    const { body } = pages.find(page => page.file === 'decisions/05-two-people.md')!
    assert.match(body, /The yes is not on GitHub, because/)
    assert.match(body, /## What else we looked at\n\n- [\s\S]*GitHub's own approvals/)
    assert.match(body, /## Who decided it\n\n\S/)
  })
  test('Nothing else was looked at: the check refuses it, and names that heading', () => {
    const page = questions.map(question => `## ${question}\n\nSome words.\n`).join('\n')
    assert.deepEqual(unanswered('decisions/x.md', page), [])
    assert.deepEqual(unanswered('decisions/x.md', page.replace('What else we looked at\n\nSome words.', 'What else we looked at\n')),
      ['docs/decisions/x.md: "What else we looked at" is empty or missing. Write what you know, also "nothing, because".'])
  })
  test('no decision leaves one of the six out', () => {
    assert.deepEqual(pages.flatMap(page => unanswered(page.file, page.body)), [])
  })
  test('there is a page for each of the sixteen that the owner agreed to, and their numbers have no gap', () => {
    assert.deepEqual(pages.map(page => Number(page.file.slice(10, 12))), pages.map((_, i) => i + 1))
    assert.ok(pages.length >= 16)
  })
})

describe('A new decision never hides the old one', () => {
  test('An old link: a page whose first line names another one leads there', () => {
    for (const { file, body } of pages) {
      const next = /^# .+\n\n\*\*Another decision took its place: \[[^\]]+\]\((\d\d-[a-z-]+\.md)\)/.exec(body)?.[1]
      if (/took its place/.test(body)) assert.ok(next && pages.some(page => page.file === `decisions/${next}`), `docs/${file} has to name its next page in the first line`)
    }
  })
})
