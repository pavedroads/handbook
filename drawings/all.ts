// Every drawing of the handbook. `npm run drawings` writes them to docs/drawings/.
import { arrow, box, drawing, frame, words } from './kit.ts'

const payment = drawing(960, 330, 'A guest pays £20 on the page of the card processor. payments writes it down, ledger books £0.33 for us and £19.67 for the café, and payouts sends the £19.67 to the café in the night.', [
  box(10, 40, 150, 92, 'plain', 'A guest', ['pays £20', 'for lunch']),
  arrow([[160, 86], [198, 86]]),
  box(200, 40, 190, 92, 'grey', 'Card processor', ['sees the card number', 'We never do']),
  arrow([[390, 86], [448, 86]]), words(419, 74, 'token', { kind: 's', note: true, middle: true }),
  box(450, 40, 170, 92, 'green', 'payments', ['knows what', 'became of it']),
  arrow([[620, 86], [678, 86]]),
  box(680, 40, 270, 92, 'gold', 'ledger', ['writes every movement down', 'and never changes a line']),
  arrow([[750, 132], [750, 188]]), arrow([[880, 132], [880, 188]]),
  box(660, 190, 150, 70, 'gold', '£0.33', ['is ours']),
  box(820, 190, 130, 70, 'green', '£19.67', ['is the café\'s']),
  arrow([[885, 260], [885, 296], [622, 296]]),
  box(450, 250, 170, 70, 'green', 'payouts', ['at 02:30, one file']),
  arrow([[450, 285], [392, 285]]),
  box(200, 250, 190, 70, 'grey', 'Bank', ['moves the money']),
  arrow([[200, 285], [162, 285]]),
  box(10, 250, 150, 70, 'plain', 'The café', ['has £19.67'])
])

const clusters = drawing(960, 640, 'GitHub holds code, lists and wishes. The platform cluster runs Pave, the sign-in, the portal and OpenRiti. The non-production cluster runs development and staging, the production cluster runs what customers use. The approval machine stands apart. All of them ask outwards, and nothing calls into them.', [
  box(10, 10, 250, 74, 'plain', 'You', ['with pave, or in the portal']),
  box(355, 10, 330, 74, 'grey', 'GitHub', ['code, people, and what shall run']),
  arrow([[135, 84], [135, 138]]), words(147, 118, 'signed in', { kind: 's', note: true }),
  arrow([[520, 140], [520, 86]]), words(532, 118, 'asks for news', { kind: 's', note: true }),
  frame(10, 140, 675, 180, 'gold', 'Platform cluster', 'ours. Apps run without it'),
  box(28, 184, 148, 116, 'plain', 'Pave', ['asks for you,', 'waits for you,', 'writes it down']),
  box(188, 184, 148, 116, 'plain', 'Sign-in', ['one for', 'everything']),
  box(348, 184, 148, 116, 'plain', 'Portal', ['a page for', 'each app']),
  box(508, 184, 160, 116, 'blue', 'OpenRiti', ['the engine:', 'turns a wish into', 'programs']),
  arrow([[180, 392], [180, 322]]), words(192, 362, 'asks for its work, sends figures', { kind: 's', note: true }),
  arrow([[600, 392], [600, 322]]), words(612, 362, 'the same', { kind: 's', note: true }),
  frame(10, 394, 455, 176, 'plain', 'Non-production cluster', 'test data'),
  box(28, 438, 204, 112, 'grey', 'development', ['new every time', 'somebody merges']),
  box(244, 438, 204, 112, 'grey', 'staging', ['as in production,', 'for 30 minutes']),
  frame(495, 394, 455, 176, 'green', 'Production cluster', 'customers'),
  box(513, 438, 196, 112, 'plain', 'Five apps', ['each in a cell', 'with its own walls']),
  box(721, 438, 212, 112, 'purple', 'The last check', ['two signatures fit,', 'or nothing starts']),
  box(725, 140, 225, 180, 'purple', 'Approval machine', ['Security owns it', '', 'shows you what', 'will change, takes', 'your yes, signs it']),
  arrow([[840, 320], [840, 436]], { dashed: true }), words(852, 362, 'the permit', { kind: 's', note: true }),
  words(480, 610, 'The clusters ask, and nobody calls into them. What has no door can not be left open.', { kind: 's', note: true, middle: true })
])

const step = (n: number, x: number, tone: Parameters<typeof box>[4], title: string, lines: string[]) => box(x, 20, 124, 128, tone, title, lines, { small: true })
const change = drawing(960, 300, 'The way of a change: your desk, pull request, build, development, staging, a yes, production. It goes back from production in under five minutes, by one person or by itself.', [
  step(1, 10, 'plain', 'Your desk', ['pave app', 'check']),
  step(2, 146, 'grey', 'Pull request', ['tests, rules,', 'and a', 'colleague']),
  step(3, 282, 'grey', 'Build', ['one image,', 'its parts,', 'a signature']),
  step(4, 418, 'blue', 'Development', ['does it', 'start?']),
  step(5, 554, 'blue', 'Staging', ['30 healthy', 'minutes, and', 'Porthos looks']),
  step(6, 690, 'purple', 'A yes', ['an approver', 'sees every', 'value']),
  step(7, 826, 'green', 'Production', ['10, 50, then', '100% of', 'the calls']),
  ...[134, 270, 406, 542, 678, 814].map(x => arrow([[x, 84], [x + 12, 84]])),
  box(282, 176, 668, 38, 'dark', 'the same image from here to the end', [], { middle: true, small: true }),
  arrow([[888, 214], [888, 262], [620, 262]], { dashed: true }),
  words(608, 267, 'worse than before? Back in under five minutes, by one person or by itself', { kind: 's', note: true }).replace('<text ', '<text text-anchor="end" ')
])

const part = (x: number, share: number, title: string, note: string) => {
  const height = 150, fresh = Math.round(height * share / 100)
  return `<rect x="${x}" y="50" width="150" height="${height - fresh}" class="grey" stroke-width="1.5"/>`
    + (fresh ? `<rect x="${x}" y="${50 + height - fresh}" width="150" height="${fresh}" class="green" stroke-width="1.5"/>` : '')
    + words(x + 75, 34, title, { kind: 't', middle: true }) + words(x + 75, 226, note, { kind: 's', note: true, middle: true })
}
const takesOver = drawing(960, 330, 'The new version gets no calls, then 10%, then 50%, then all of them, ten minutes each, compared with the old one. If it does worse, all calls go back to the old version at once.', [
  part(20, 0, 'It starts', 'no calls yet'), part(212, 10, '10%', '10 minutes, 200 calls'), part(404, 50, '50%', '10 minutes, 200 calls'),
  part(596, 100, 'All', '10 minutes, 200 calls'), part(788, 100, 'Latest', 'after 30 minutes more'),
  ...[170, 362, 554, 746].map(x => arrow([[x + 5, 125], [x + 37, 125]])),
  words(95, 130, 'old', { tone: 'grey', kind: 'b', middle: true }), words(287, 122, 'old', { tone: 'grey', kind: 'b', middle: true }), words(479, 92, 'old', { tone: 'grey', kind: 'b', middle: true }),
  words(479, 167, 'new', { tone: 'green', kind: 'b', middle: true }), words(671, 130, 'new', { tone: 'green', kind: 'b', middle: true }), words(863, 130, 'new', { tone: 'green', kind: 'b', middle: true }),
  arrow([[671, 246], [671, 286], [95, 286], [95, 246]], { dashed: true }),
  words(383, 312, 'worse than the old one? Every call goes back at once, by itself', { kind: 's', note: true, middle: true })
])

const twoLocks = drawing(960, 330, 'Production starts an image only when two signatures fit. The build record comes from the shared build on GitHub. The permit comes from the approval machine, after a person said yes. The last check in production compares both at every start.', [
  box(10, 20, 270, 116, 'grey', '1. The build record', ['signed by our shared build:', 'from main of this repository,', 'by our own workflow']),
  box(10, 194, 270, 116, 'purple', '2. The permit', ['by the approval machine:', 'a person agreed to this app,', 'this image, in production']),
  arrow([[280, 78], [372, 78], [372, 140], [418, 140]]), arrow([[280, 252], [372, 252], [372, 190], [418, 190]]),
  box(420, 100, 240, 130, 'dark', 'The last check', ['in the production cluster,', 'at every start,', 'also without the internet']),
  arrow([[660, 140], [716, 140], [716, 78], [746, 78]]), arrow([[660, 190], [716, 190], [716, 252], [746, 252]]),
  words(688, 128, 'both', { kind: 's', note: true, middle: true }), words(688, 212, 'one', { kind: 's', note: true, middle: true }),
  box(748, 36, 202, 84, 'green', 'It starts', ['and gets 10%', 'of the calls']),
  box(748, 210, 202, 84, 'red', 'It does not start', ['and Security', 'is called'])
])

export const drawings: Record<string, string> = { payment, clusters, change, 'takes-over': takesOver, 'two-locks': twoLocks }
