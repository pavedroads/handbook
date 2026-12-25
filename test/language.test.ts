// Our words, on every page: short, everyday English, and one word for one thing.
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { readPages } from '../site/pages.ts'
import { picturesPart } from '../site/pictures.ts'
import { questionsPage } from '../site/questions.ts'

const pages = [...readPages(join(import.meta.dirname, '../docs')), questionsPage().page, { file: '../pictures.yaml', body: picturesPart().join('\n') }]
const not: [RegExp, string][] = [
  [/—|–/, 'a long dash. Make two sentences, or use a comma'],
  [/\be\.g\.|\bi\.e\.|\betc\./i, 'a short form of Latin. Write "such as" or "that is"'],
  [/\bmicroservices?\b/i, 'microservice. We say component'],
  [/\balerts?\b/i, 'alert. We say alarm'],
  [/\bphases?\b/i, 'phase. We say step'],
  [/\b(utili[sz]e|leverage|seamless(ly)?|robust|simply|just run)\b/i, 'a word that says nothing'],
  [/\b(he|she|his|her|him)\b/i, 'he or she. We say they'],
  [/@[a-z][\w-]+/i, 'a name with @, which writes to a person on GitHub'],
  [/\[(here|click here|this link)\]\(/i, 'a link whose words do not say where it leads']
]

test('every page speaks plain English', () => {
  const found: string[] = []
  for (const { file, body } of pages) {
    // The list of our words names the ones that we do not say. Everything that somebody types is left out too.
    const text = file === 'look-up/words.md' ? body.replace(/\|[^|\n]*\|$/gm, '') : body
    text.replace(/```[\s\S]*?```|`[^`\n]*`/g, code => code.replace(/[^\n]/g, ' ')).split('\n').forEach((line, i) => {
      for (const [word, say] of not) if (word.test(line)) found.push(`docs/${file}, line ${i + 1} after the facts: ${say}\n    ${line.trim()}`)
    })
  }
  assert.deepEqual(found, [], `\n${found.join('\n')}`)
})

test('no sentence is longer than 32 words', () => {
  const found: string[] = []
  for (const { file, body } of pages) {
    const text = body.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '').replace(/!\[[^\]]*\]\([^)]*\)(\{[^}]*\})?/g, '').replace(/\]\([^)]*\)/g, ']')
    for (const block of text.split(/\n\s*\n|\n\s*(?:[-*]|\d+\.) |\||\n#+ /)) for (const sentence of block.split(/(?<=[.?!:])\s+/)) {
      const words = sentence.trim().split(/\s+/).length
      if (words > 32) found.push(`docs/${file}: ${words} words: ${sentence.trim().slice(0, 90)}...`)
    }
  }
  assert.deepEqual(found, [], `\n${found.join('\n')}`)
})
