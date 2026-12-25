// The 65 questions, from questions.yaml, and the page made from them.
// By hand: `node site/questions.ts` lists what is still open, and what would prove it.
import { existsSync, readFileSync } from 'node:fs'
import { join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { onMain } from './on-main.ts'
import type { Page } from './pages.ts'
import { isDay, missing, readRuns, type Things } from './runs.ts'

const root = join(import.meta.dirname, '..')
const github = 'https://github.com/pavedroads'

/** How many questions each topic has. A question that gets lost would leave a gap, so the numbers stand here too. */
export const counts = { A: 7, B: 7, C: 6, D: 5, E: 11, F: 10, G: 6, H: 3, I: 6, J: 4 }
const ids = Object.entries(counts).flatMap(([topic, count]) => Array.from({ length: count }, (_, i) => `${topic}${i + 1}`))
const always = ['question', 'answer', 'page', 'test', 'passed'] as const, sometimes = ['in', 'seen', 'built', 'because', 'needs'] as const

/** `passed` is missing as long as the answer counts as no. */
export type Question = { id: string, question: string, answer: string, page: string, test: string, passed?: string, in?: string, seen?: string, built?: string, because?: string, needs?: string[], lost?: true }
export type Questions = { text: string, topics: Record<string, string>, runs: Record<string, string>, all: Question[] }

export function readQuestions(text = readFileSync(join(root, 'questions.yaml'), 'utf8'), today = new Date().toISOString().slice(0, 10)): Questions {
  const { topics, runs, questions } = yaml(text) as { topics: Record<string, string>, runs: Record<string, string>, questions: Record<string, Record<string, string> & { needs?: string[] }> }
  const wrong = (id: string, says: string) => new Error(`questions.yaml: ${id}: ${says}`)
  for (const id of Object.keys(questions)) if (!ids.includes(id)) throw wrong(id, `there is no such question. The topics have ${Object.entries(counts).map(([topic, count]) => `${topic} ${count}`).join(', ')}`)
  const all = ids.map(id => {
    const one = questions[id]
    if (!one) throw wrong(id, 'this question is missing')
    for (const key of Object.keys(one)) if (![...always, ...sometimes].includes(key as 'in')) throw wrong(id, `${key} is not a key. We know ${[...always, ...sometimes].join(', ')}`)
    for (const key of always) if (!one[key]) throw wrong(id, `${key} is missing`)
    const { passed, ...rest } = one as Record<typeof always[number], string> & Partial<Record<Exclude<typeof sometimes[number], 'needs'>, string>> & { needs?: string[] }
    if (passed === 'no') {
      if (one.in || one.seen || one.needs) throw wrong(id, 'it says no, so "in", "seen" and "needs" have no place. Write what is there already into "built"')
      if (Boolean(one.built) === Boolean(one.because)) throw wrong(id, 'a no needs "built" (what is there, and what nobody has seen yet) or "because" (why we don\'t do it), and not both')
      return { id, ...rest }
    }
    if (!isDay(passed)) throw wrong(id, `passed is "no" or a day such as 2026-12-26, not ${passed}`)
    if (passed > today) throw wrong(id, `${passed} has not come yet`)
    if (!one.in && !one.seen) throw wrong(id, `it passed on ${passed}, but nobody wrote what proves it. Write what answered into "seen", or the place of the test into "in"`)
    if (one.built || one.because) throw wrong(id, `it passed on ${passed}, so "built" and "because" are over. Write what answered into "seen"`)
    if (!Array.isArray(one.needs)) throw wrong(id, `it passed on ${passed}, so "needs" has to name what it leans on in runs.yaml, such as [create]. Nothing there fits? Write []`)
    if (one.in && !runs[one.in.split('/')[0]!]) throw wrong(id, `"runs" names no run of ${one.in.split('/')[0]}, so nobody can look the test up`)
    return { id, ...rest, passed }
  })
  return { text, topics, runs, all }
}

function yaml(text: string): unknown {
  try { return parse(text, { schema: 'failsafe' }) } catch (error) {
    throw new Error(`questions.yaml: ${(error as Error).message.trimEnd()}\nA text with a colon in it needs quotes around it.`)
  }
}

const dayOf = (day: string) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(day))

/** One file of a repository of ours, as it stands on main. Our own files are the ones that lie here. */
async function fileOf(repository: string, path: string): Promise<string | undefined> {
  if (repository !== 'handbook') return (await onMain(repository))[path]
  return existsSync(join(root, path)) ? readFileSync(join(root, path), 'utf8') : undefined
}

/** Somebody renames a test or takes it out, and our answer stands on nothing. Then it counts as no, until somebody has looked. */
export async function withoutLost(questions: Questions, read = fileOf): Promise<Questions> {
  const all = await Promise.all(questions.all.map(async (one): Promise<Question> => {
    if (!one.passed || !one.in) return one
    const [repository, ...path] = one.in.split('/'), text = await read(repository!, path.join('/'))
    if (text?.replaceAll('\\', '').includes(one.test)) return one
    const { passed, in: place, seen, needs, ...rest } = one
    return { ...rest, lost: true, built: `It passed on ${dayOf(passed)}. Today \`${place}\` ${text === undefined ? 'is gone' : 'holds no test of that name'}, so this counts as no until somebody has looked.` }
  }))
  return { ...questions, all }
}

/** `titles` holds the title of every other page, so that a link says where it leads. `things` is what runs today: the two pages never say different things. */
export function questionsPage({ text, topics, runs, all }: Questions = readQuestions(), titles?: Map<string, string>, things: Things = readRuns()): { page: Page, files: Map<string, string> } {
  const passed = all.filter(one => one.passed), open = all.filter(one => !one.passed), real = passed.filter(one => one.seen)
  const more = ({ id, page }: Question) => {
    const file = page.split('#')[0]!
    if (titles && !titles.has(file)) throw new Error(`questions.yaml: ${id}: there is no page ${file}`)
    return `More: [${titles?.get(file) ?? file}](${posix.relative('look-up', page)})`
  }
  const notYet = ({ id, needs = [], seen }: Question) => {
    const not = missing(needs, things)
    if (seen && not.length) throw new Error(`questions.yaml: ${id}: it says that it was seen for real, and runs.yaml says that ${not.map(({ name }) => name).join(', ')} does not run yet. One of the two is old`)
    return not.length ? [`**Only a test, because this does not run yet:** ${not.map(({ what }) => what).join('. ')}.`] : []
  }
  const proof = ({ test, in: place, seen, passed }: Question) => [
    `**Passed on ${dayOf(passed!)}:** ${place ? `the test [${test}](${github}/${place.replace('/', '/blob/main/')}) in \`${place.split('/')[0]}\`.` : `a test by hand. ${test}`}`,
    ...(seen ? [`**What answered for real:** ${seen}`] : [])
  ]
  const nothing = ({ test, built, because }: Question) => [built ? `**So far:** ${built}` : `**Why not:** ${because}`, `**It counts when:** ${test}`]
  const section = (one: Question) => [`#### ${one.id}. ${one.question} { #${one.id.toLowerCase()} }`, '', one.answer, '', ...[...(one.passed ? [...proof(one), ...notYet(one)] : nothing(one)), more(one)].flatMap(line => [`- ${line}`]), '']
  const mine = (topic: string, some: Question[]) => some.filter(({ id }) => id.startsWith(topic))
  const body = [
    '# 65 questions to ask any platform', '',
    'Would you trust your work to a platform? These questions help you to find out. We answer them for ours. To score your own, [take the list without our answers](#score-your-own-platform).', '',
    `**${passed.length} of ${all.length} have passed.** The other ${open.length} count as no, and they come first.`, '',
    'A question passes only when there is a test for it, and somebody saw that test pass. An answer that nobody can check counts as no, also when the thing itself is built.', '',
    `- ${real.length} of the ${passed.length} we also saw for real, on the running platform or on GitHub.`,
    `- ${passed.length - real.length} passed only as a test of our code. There a small program may play GitHub, a cluster or a language model.`, '',
    '| Topic | Passed |', '|---|---|', ...Object.entries(topics).map(([topic, name]) => `| ${topic}. ${name} | ${mine(topic, passed).length} of ${mine(topic, all).length} |`), '',
    `## Not passed: ${open.length} { #not-passed }`, '',
    '### Built, and not seen yet', '', 'Something is there. Nobody has seen it do the whole thing that the question asks for.', '', ...open.filter(one => one.built).flatMap(section),
    '### No, and why', '', ...open.filter(one => one.because).flatMap(section),
    `## Passed: ${passed.length} { #passed }`, '',
    `Every test in a repository runs again with each change. We read them in these runs on GitHub: ${Object.entries(runs).map(([repository, run]) => `[${repository}](${github}/${repository}/actions/runs/${run})`).join(', ')}.`, '',
    ...Object.entries(topics).filter(([topic]) => mine(topic, passed).length).flatMap(([topic, name]) => [`### ${topic}. ${name}`, '', ...mine(topic, passed).flatMap(section)]),
    '## Score your own platform', '',
    'Copy the list into an issue or a page of your own. Go through it with somebody who uses the platform and did not build it.', '',
    '1. Tick a question only when you can name the test, and the day on which somebody saw it pass. "We have that" is no tick.',
    '2. Write the day behind it. After a year, or a big change, ask again.',
    '3. Look at the questions without a tick. Which one costs a team the most time today? Begin there.', '',
    '```markdown', ...Object.entries(topics).flatMap(([topic, name], i) => [...(i ? [''] : []), `## ${topic}. ${name}`, '', ...mine(topic, all).map(({ id, question }) => `- [ ] ${id}. ${question}`)]), '```', '',
    '## For programs', '', 'The questions, our answers, the tests and the days as one file: [questions.yaml](questions.yaml).', ''
  ]
  return {
    page: {
      file: 'look-up/questions.md', kind: 'look-up', title: '65 questions to ask any platform', needs: [], saysItself: true, says: `65 questions to check any platform by, and what ours can answer today. ${passed.length} have passed.`,
      madeFrom: { repository: 'handbook', file: 'questions.yaml' }, body: body.join('\n')
    },
    files: new Map([['look-up/questions.yaml', text]])
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const { all } = await withoutLost(readQuestions()), open = all.filter(one => !one.passed)
    for (const { id, question, test, lost, built } of open) console.log(`${id}  ${question}\n    ${lost ? `LOST: ${test}\n    ${built}` : `Try: ${test}`}\n`)
    console.log(`${all.length - open.length} of ${all.length} have passed, ${open.length} are open. How to add a day stands at the top of questions.yaml.`)
  } catch (error) {
    // A slip in the file needs one sentence. Anything else is a mistake of ours, and shows where it is.
    const { message, stack } = error as Error
    console.error(message.startsWith('questions.yaml: ') ? message : stack)
    process.exitCode = 1
  }
}
