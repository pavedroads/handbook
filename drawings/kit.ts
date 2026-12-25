// A small kit for our drawings. The colours are those of the slides, and each has a light and a dark form.
// A drawing works alone (GitHub shows the file) and inside a page, where it follows the switch for light and dark.

export type Tone = 'plain' | 'grey' | 'gold' | 'blue' | 'green' | 'purple' | 'red' | 'dark'

//                 fill       edge       title      note
const light: Record<Tone, string[]> = {
  plain: ['#ffffff', '#cbd5de', '#172235', '#4a5868'], grey: ['#f2f4f6', '#d7dfe5', '#172235', '#4a5868'],
  gold: ['#fff5db', '#d9b24a', '#6b4a00', '#6a5522'], blue: ['#e9f1fa', '#86a8c6', '#1d4f78', '#3c566e'],
  green: ['#e7f4ef', '#83b9a9', '#115e4f', '#3a6156'], purple: ['#f2eefb', '#b0a0dc', '#4b3785', '#594c80'],
  red: ['#fceeec', '#e0a29b', '#97302b', '#7c4440'], dark: ['#172235', '#172235', '#ffffff', '#c7d2de']
}
const dark: Record<Tone, string[]> = {
  plain: ['#1c222c', '#475366', '#f1f5fa', '#b9c4d2'], grey: ['#232a36', '#3c4759', '#f1f5fa', '#b9c4d2'],
  gold: ['#33290f', '#a5822c', '#f7db8c', '#dcc794'], blue: ['#14293d', '#4a7296', '#b7d8f7', '#a9c1d8'],
  green: ['#143029', '#3f8672', '#a5e5d2', '#a3c9be'], purple: ['#271f45', '#7564ae', '#d6cafa', '#bdb1e0'],
  red: ['#3b1f1d', '#a4574f', '#f7bab3', '#dda9a3'], dark: ['#e4eaf2', '#e4eaf2', '#172235', '#3c4759']
}
const wire = { light: '#5b6b80', dark: '#9fb0c6' }

const names = (table: Record<Tone, string[]>, line: string) =>
  `--d-wire:${line};` + Object.entries(table).map(([tone, [fill, edge, title, note]]) => `--d-${tone}:${fill};--d-${tone}-edge:${edge};--d-${tone}-title:${title};--d-${tone}-note:${note};`).join('')

const style = [
  `.d{${names(light, wire.light)}font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}`,
  `@media (prefers-color-scheme:dark){.d:not([data-page]){${names(dark, wire.dark)}}}`,
  `[data-md-color-scheme="slate"] .d{${names(dark, wire.dark)}}`,
  '.d text{font-size:16px}.d .t{font-weight:700;font-size:18px}.d .s{font-size:15px}.d .b{font-weight:700;font-size:15px}',
  '.d .w{stroke:var(--d-wire);stroke-width:2.5;fill:none}.d .h{fill:var(--d-wire)}.d .dash{stroke-dasharray:7 6}',
  ...Object.keys(light).map(tone => `.d .${tone}{fill:var(--d-${tone});stroke:var(--d-${tone}-edge)}.d .${tone}-t{fill:var(--d-${tone}-title)}.d .${tone}-n{fill:var(--d-${tone}-note)}`)
].join('\n')

const safe = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

/** Words at one place, which is their beginning, their middle or their end. kind: t is a title, s is small, b is bold. */
export const words = (x: number, y: number, text: string, { tone = 'plain' as Tone, kind = '', note = false, middle = false, end = false } = {}) =>
  `<text x="${x}" y="${y}" class="${kind ? `${kind} ` : ''}${tone}-${note ? 'n' : 't'}"${middle ? ' text-anchor="middle"' : end ? ' text-anchor="end"' : ''}>${safe(text)}</text>`

/** A box with a title and some lines below it. The browser test sees to it that the words stay inside, also with the wide letters of another computer. */
export function box(x: number, y: number, w: number, h: number, tone: Tone, title: string, lines: string[] = [], { middle = false, small = false } = {}) {
  const at = middle ? x + w / 2 : x + (small ? 10 : 14)
  const top = middle && !lines.length ? y + h / 2 + 6 : y + (small ? 24 : 30)
  return `<g class="box"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" stroke-width="1.5" class="${tone}"/>`
    + words(at, top, title, { tone, kind: small ? 'b' : 't', middle })
    + lines.map((line, i) => line && words(at, top + (small ? 20 : 24) + i * 21, line, { tone, kind: 's', note: true, middle })).join('') + '</g>'
}

/** A frame around other boxes: only its first line of words belongs to it. */
export const frame = (x: number, y: number, w: number, h: number, tone: Tone, title: string, note = '') =>
  `<g class="box"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" stroke-width="1.5" class="${tone}"/>`
  + `<text x="${x + 16}" y="${y + 28}"><tspan class="t ${tone}-t">${safe(title)}</tspan>${note ? `<tspan class="s ${tone}-n" dx="10">${safe(note)}</tspan>` : ''}</text></g>`

/** An arrow through the given points. Its head stands at the last one. */
export function arrow(points: [number, number][], { dashed = false } = {}) {
  const [last, before] = [points.at(-1)!, points.at(-2)!]
  const turn = Math.atan2(last[1] - before[1], last[0] - before[0]) * 180 / Math.PI
  const end: [number, number] = [last[0] - 8 * Math.cos(turn * Math.PI / 180), last[1] - 8 * Math.sin(turn * Math.PI / 180)]
  const way = [...points.slice(0, -1), end].map(([x, y]) => `${+x.toFixed(1)},${+y.toFixed(1)}`).join(' ')
  return `<polyline points="${way}" class="w${dashed ? ' dash' : ''}"/><path d="M0,0L-12,-6.5L-12,6.5Z" class="h" transform="translate(${last[0]},${last[1]})rotate(${+turn.toFixed(1)})"/>`
}

/** `says` is what somebody hears who can't see the drawing. */
export const drawing = (width: number, height: number, says: string, parts: string[]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" class="d" role="img" aria-label="${safe(says).replaceAll('"', '&quot;')}">\n<style>\n${style}\n</style>\n${parts.join('\n')}\n</svg>\n`
