// Every drawing of the handbook. `npm run drawings` writes them to docs/drawings/.
// All are 800 wide, so that the letters stay big enough in the text column of a page.
import { arrow, box, drawing, frame, words } from './kit.ts'

const payment = drawing(800, 340, 'A guest pays £20 on the page of the card processor. payments writes it down, ledger books £0.33 for us and £19.67 for the café, and payouts sends the £19.67 to the café in the night.', [
  box(8, 40, 112, 92, 'plain', 'A guest', ['pays £20', 'for lunch']),
  arrow([[120, 86], [148, 86]]),
  box(150, 40, 184, 92, 'grey', 'Card processor', ['sees the number.', 'We never do']),
  arrow([[334, 86], [394, 86]]), words(362, 74, 'token', { kind: 's', note: true, middle: true }),
  box(396, 40, 138, 92, 'green', 'payments', ['knows what', 'became of it']),
  arrow([[534, 86], [562, 86]]),
  box(564, 40, 228, 92, 'gold', 'ledger', ['writes every movement,', 'and never changes a line']),
  arrow([[610, 132], [610, 178]]), arrow([[729, 132], [729, 178]]),
  box(564, 180, 92, 70, 'gold', '£0.33', ['is ours']),
  box(666, 180, 126, 70, 'green', '£19.67', ['for the café']),
  arrow([[729, 250], [729, 297], [548, 297]]),
  box(366, 262, 180, 70, 'green', 'payouts', ['at 02:30, one file']),
  arrow([[366, 297], [336, 297]]),
  box(176, 262, 158, 70, 'grey', 'Bank', ['moves the money']),
  arrow([[176, 297], [148, 297]]),
  box(8, 262, 138, 70, 'plain', 'The café', ['has £19.67'])
])

const clusters = drawing(800, 630, 'GitHub holds code, lists and wishes. The platform cluster runs Pave, the sign-in, the portal and OpenRiti. The non-production cluster runs development and staging, the production cluster runs what customers use. The approval machine stands apart. All of them ask outwards, and nothing calls into them.', [
  box(8, 10, 236, 74, 'plain', 'You', ['with pave or the portal']),
  box(290, 10, 312, 74, 'grey', 'GitHub', ['code, people, and what shall run']),
  arrow([[120, 84], [120, 138]]), words(132, 118, 'signed in', { kind: 's', note: true }),
  arrow([[440, 140], [440, 86]]), words(452, 118, 'asks for news', { kind: 's', note: true }),
  frame(8, 140, 594, 180, 'gold', 'Platform cluster', 'ours. Apps run without it'),
  box(20, 184, 138, 118, 'plain', 'Pave', ['asks for you,', 'waits for you,', 'writes it down'], { small: true }),
  box(166, 184, 136, 118, 'plain', 'Sign-in', ['one for', 'everything'], { small: true }),
  box(310, 184, 132, 118, 'plain', 'Portal', ['a page for', 'each app'], { small: true }),
  box(450, 184, 140, 118, 'blue', 'OpenRiti', ['the engine:', 'makes programs', 'from wishes'], { small: true }),
  box(618, 140, 174, 180, 'purple', 'Approval machine', ['Security owns it', '', 'shows you what', 'will change, takes', 'your yes, signs it'], { small: true }),
  arrow([[170, 392], [170, 322]]), words(182, 362, 'asks for its work, sends figures', { kind: 's', note: true }),
  arrow([[500, 392], [500, 322]]), words(512, 362, 'the same', { kind: 's', note: true }),
  frame(8, 394, 384, 176, 'plain', 'Non-production cluster', 'test data'),
  box(20, 438, 176, 112, 'grey', 'development', ['new every time', 'somebody merges']),
  box(204, 438, 176, 112, 'grey', 'staging', ['as in production,', 'for 30 minutes']),
  frame(408, 394, 384, 176, 'green', 'Production cluster', 'customers'),
  box(420, 438, 172, 112, 'plain', 'Five apps', ['each in a cell', 'with its own walls']),
  box(600, 438, 180, 112, 'purple', 'The last check', ['two signatures fit,', 'or nothing starts']),
  arrow([[705, 320], [705, 436]], { dashed: true }), words(693, 362, 'the permit', { kind: 's', note: true, end: true }),
  words(400, 604, 'The clusters ask, and nobody calls into them. What has no door can not be left open.', { kind: 's', note: true, middle: true })
])

const step = (column: number, row: number, tone: Parameters<typeof box>[4], title: string, lines: string[]) => box(4 + column * 204, 10 + row * 140, 180, 92, tone, title, lines, { small: true })
const next = (column: number, row: number) => arrow([[184 + column * 204, 56 + row * 140], [206 + column * 204, 56 + row * 140]])
const change = drawing(800, 290, 'The way of a change: your desk, pull request, build, development, staging, a yes, production. It goes back from production in under five minutes, by one person or by itself.', [
  step(0, 0, 'plain', '1. Your desk', ['pave app check']), next(0, 0),
  step(1, 0, 'grey', '2. Pull request', ['tests, rules,', 'and a colleague']), next(1, 0),
  step(2, 0, 'grey', '3. Build', ['one image, the list', 'of parts, signed']), next(2, 0),
  step(3, 0, 'blue', '4. Development', ['does it start?']),
  arrow([[706, 102], [706, 126], [94, 126], [94, 148]]),
  step(0, 1, 'blue', '5. Staging', ['30 healthy minutes,', 'and our scanner looks']), next(0, 1),
  step(1, 1, 'purple', '6. A yes', ['an approver sees', 'every value']), next(1, 1),
  step(2, 1, 'green', '7. Production', ['10, 50, then 100%', 'of the calls']),
  arrow([[592, 196], [614, 196]], { dashed: true }),
  step(3, 1, 'red', 'Worse?', ['back in 5 minutes, by', 'itself or one person']),
  words(400, 274, 'From the build on it is the same image, bit for bit.', { kind: 's', note: true, middle: true })
])

const part = (n: number, share: number, title: string, note: string[]) => {
  const x = 8 + n * 164, height = 150, fresh = Math.round(height * share / 100)
  return `<rect x="${x}" y="50" width="128" height="${height - fresh}" class="grey" stroke-width="1.5"/>`
    + (fresh ? `<rect x="${x}" y="${50 + height - fresh}" width="128" height="${fresh}" class="green" stroke-width="1.5"/>` : '')
    + words(x + 64, 34, title, { kind: 't', middle: true }) + note.map((line, i) => words(x + 64, 224 + i * 20, line, { kind: 's', note: true, middle: true })).join('')
    + (n < 4 ? arrow([[x + 131, 125], [x + 162, 125]]) : '')
}
const inPart = (n: number, y: number, text: 'old' | 'new') => words(72 + n * 164, y, text, { tone: text === 'old' ? 'grey' : 'green', kind: 'b', middle: true })
const takesOver = drawing(800, 340, 'The new version gets no calls, then 10%, then 50%, then all of them, ten minutes each, compared with the old one. If it does worse, all calls go back to the old version at once.', [
  part(0, 0, 'It starts', ['no calls yet']), part(1, 10, '10%', ['10 minutes,', '200 calls']), part(2, 50, '50%', ['10 minutes,', '200 calls']),
  part(3, 100, 'All', ['10 minutes,', '200 calls']), part(4, 100, 'Latest', ['after 30', 'minutes more']),
  inPart(0, 130, 'old'), inPart(1, 122, 'old'), inPart(2, 92, 'old'), inPart(2, 167, 'new'), inPart(3, 130, 'new'), inPart(4, 130, 'new'),
  arrow([[564, 256], [564, 292], [72, 292], [72, 236]], { dashed: true }),
  words(318, 320, 'worse than the old one? Every call goes back at once, by itself', { kind: 's', note: true, middle: true })
])

const twoLocks = drawing(800, 320, 'Production starts an image only when two signatures fit. The build record comes from the shared build on GitHub. The permit comes from the approval machine, after a person said yes. The last check in production compares both at every start.', [
  box(8, 16, 262, 116, 'grey', '1. The build record', ['signed by our shared build:', 'from main of this repository,', 'by our own workflow']),
  box(8, 188, 262, 116, 'purple', '2. The permit', ['by the approval machine:', 'a person agreed to this app,', 'this image, in production']),
  arrow([[270, 74], [298, 74], [298, 136], [324, 136]]), arrow([[270, 246], [298, 246], [298, 184], [324, 184]]),
  box(326, 96, 228, 128, 'dark', 'The last check', ['in production,', 'at every start,', 'without the internet too']),
  arrow([[554, 136], [600, 136], [600, 74], [622, 74]]), arrow([[554, 184], [600, 184], [600, 246], [622, 246]]),
  words(577, 126, 'both', { kind: 's', note: true, middle: true }), words(577, 205, 'one', { kind: 's', note: true, middle: true }),
  box(624, 28, 168, 92, 'green', 'It starts', ['and gets 10%', 'of the calls']),
  box(624, 200, 168, 92, 'red', 'It stays out', ['and Security', 'is called'])
])

export const drawings: Record<string, string> = { payment, clusters, change, 'takes-over': takesOver, 'two-locks': twoLocks }
