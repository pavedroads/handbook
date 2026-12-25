// An alarm sends somebody to a page here at three in the morning. The sentence at the top of that page has to be the one that they have just read.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { onMain } from '../site/on-main.ts'
import { readPages } from '../site/pages.ts'

/** Every text that a program can put into an alarm. What it fills in at that moment, such as {{ $value }} or ${why}, may be anything. */
const texts = (file: string) => [...file.matchAll(/'((?:[^'\\\n]|\\.)+)'|`([^`\n]+)`|"((?:[^"\\\n]|\\.)+)"/g)].map(([, one, two, three]) => one ?? two ?? three!)
/** Also only its first sentences: a page need not repeat all of a long one. */
const beginnings = (text: string) => [...text.matchAll(/\.(?= |$)/g)].map(({ index }) => text.slice(0, index + 1)).concat(text)
const pattern = (text: string) => new RegExp(`^${text.split(/\{\{[^}]*\}\}|\$\{[^}]*\}/).map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.+')}\\.?$`)

test('what an alarm says on its page is what the alarm says', async () => {
  const files = (await Promise.all([['platform-clusters', /^alarms\/[a-z-]+\.yaml$/], ['security-guardrails', /^approval\/(outside|nobody-looks)\.ts$/], ['platform-pave', /^api\/clock\.ts$/]].map(async ([name, which]) =>
    Object.entries(await onMain(name as string)).filter(([file]) => (which as RegExp).test(file)).map(([, text]) => text)))).flat()
  // A text that is only a place to fill in would fit everything.
  const real = files.flatMap(texts).flatMap(beginnings).filter(text => (text.replace(/\{\{[^}]*\}\}|\$\{[^}]*\}/g, '').match(/[a-z]{2,}/gi) ?? []).length > 2).map(pattern)
  const said = readPages('docs').filter(({ file }) => file.startsWith('alarms/')).flatMap(({ file, body }) => [...body.matchAll(/^\*\*It says:\*\* .+$/gm)].flatMap(([line]) => [...line.matchAll(/"(.+?\.)"/g)].map(([, sentence]) => ({ file, sentence: sentence! }))))
  assert.ok(said.length >= 12, `the pages still quote their alarms: ${said.length}`)
  assert.deepEqual(said.filter(({ sentence }) => !real.some(one => one.test(sentence))).map(({ file, sentence }) => `docs/${file}: no alarm says "${sentence}"`), [])
})
