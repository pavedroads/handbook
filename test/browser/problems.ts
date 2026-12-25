// Runs inside the page. Says what a visitor would trip over: a page that is too wide, words that are too pale or too small, words that leave their box,
// and what makes no sense to somebody who hears the page.

export function problems(): string[] {
  const wrong: string[] = [], root = document.documentElement
  if (root.scrollWidth > innerWidth + 1) wrong.push(`it is ${root.scrollWidth} wide on a screen of ${innerWidth}`)

  // ---- colours, as the browser paints them
  const pen = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!
  const known = new Map<string, number[]>()
  const colour = (text: string) => {
    if (!known.has(text)) { pen.clearRect(0, 0, 1, 1); pen.fillStyle = text; pen.fillRect(0, 0, 1, 1); const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data; known.set(text, [r!, g!, b!, a! / 255]) }
    return known.get(text)!
  }
  const over = (top: number[], below: number[], share = 1) => { const a = top[3]! * share; return [0, 1, 2].map(i => top[i]! * a + below[i]! * (1 - a)).concat(1) }
  const light = (c: number[]) => { const [r, g, b] = c.slice(0, 3).map(v => v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4); return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! }
  const contrast = (a: number[], b: number[]) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m) as [number, number]; return (x + 0.05) / (y + 0.05) }
  const behind = (element: Element | null): number[] => {
    if (!element) return colour(getComputedStyle(document.documentElement).backgroundColor)[3] ? colour(getComputedStyle(document.documentElement).backgroundColor) : [255, 255, 255, 1]
    const own = colour(getComputedStyle(element).backgroundColor)
    return own[3] === 1 ? own : own[3] === 0 ? behind(element.parentElement) : over(own, behind(element.parentElement))
  }
  const pale = new Set<string>()
  const say = (text: string, ratio: number, needs: number) => { if (ratio < needs - 0.05) pale.add(`"${text.trim().replace(/\s+/g, ' ').slice(0, 40)}" is too pale: ${ratio.toFixed(1)}, it needs ${needs}`) }

  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node = texts.nextNode(); node; node = texts.nextNode()) {
    const element = node.parentElement!
    if (!node.textContent!.trim() || element.closest('svg, script, style, noscript, [hidden], [aria-hidden="true"], [inert]')) continue
    const box = element.getBoundingClientRect(), look = getComputedStyle(element)
    if (!box.width || !box.height || look.visibility !== 'visible' || !element.checkVisibility({ opacityProperty: true })) continue
    let share = 1
    for (let up: Element | null = element; up; up = up.parentElement) share *= Number(getComputedStyle(up).opacity)
    const back = behind(element), size = parseFloat(look.fontSize), big = size >= 24 || (size >= 18.6 && Number(look.fontWeight) >= 700)
    say(node.textContent!, contrast(over(colour(look.color), back, share), back), big ? 3 : 4.5)
  }

  // ---- for somebody who hears the page: one title, no level left out, and words for every link, button and picture
  const headings = [...document.querySelectorAll('article :is(h1, h2, h3, h4, h5, h6)')].map(one => ({ level: Number(one.tagName[1]), text: one.textContent!.trim() }))
  if (headings.filter(({ level }) => level === 1).length !== 1) wrong.push(`it has ${headings.filter(({ level }) => level === 1).length} titles`)
  headings.forEach(({ level, text }, i) => { if (i && level > headings[i - 1]!.level + 1) wrong.push(`the heading "${text}" leaves out a level`) })
  for (const one of document.querySelectorAll<HTMLElement>('a[href], button')) {
    if (one.checkVisibility() && !`${one.textContent}${one.getAttribute('aria-label') ?? ''}${one.title}`.trim()) wrong.push(`no words for ${one.outerHTML.slice(0, 80)}`)
  }
  for (const one of document.querySelectorAll('img:not([alt]), [role="img"]:not([aria-label])')) wrong.push(`no words for the picture ${one.outerHTML.slice(0, 80)}`)

  // ---- drawings: words stay in their box, and can be read on it
  // Another computer may have wider letters than this one. The widest usual ones are those of DejaVu Sans: 26 letters of it are 14.6 wide, or 16.5 in bold.
  // So we spread our letters until they are as wide.
  const spread = ({ fontWeight, fontFamily }: CSSStyleDeclaration) => {
    pen.font = `${fontWeight} 100px ${fontFamily}`
    return Math.max(0, ((Number(fontWeight) >= 700 ? 16.5 : 14.6) - pen.measureText('abcdefghijklmnopqrstuvwxyz').width / 100) / 26)
  }
  for (const drawing of document.querySelectorAll('.drawing svg')) {
    const boxes = [...drawing.querySelectorAll('rect')].map(rect => ({ at: rect.getBoundingClientRect(), fill: colour(getComputedStyle(rect).fill) }))
    const scale = drawing.getBoundingClientRect().width / (drawing as SVGSVGElement).viewBox.baseVal.width
    for (const text of drawing.querySelectorAll<SVGTextElement>('text')) {
      const size = Math.min(...[text, ...text.querySelectorAll('tspan')].map(one => parseFloat(getComputedStyle(one).fontSize))) * scale
      if (size < 12) wrong.push(`in the drawing "${text.textContent}" is ${size.toFixed(1)} pixels high. That is too small to read`)
      const inside = () => {
        const at = text.getBoundingClientRect(), x = at.left + Math.min(at.width / 2, 20), y = at.top + at.height / 2
        const own = boxes.filter(({ at: box }) => x > box.left && x < box.right && y > box.top && y < box.bottom), nearest = own.at(-1)
        return { own, fits: !nearest || (at.left >= nearest.at.left && at.right <= nearest.at.right && at.top >= nearest.at.top - 1 && at.bottom <= nearest.at.bottom + 1) }
      }
      const { own, fits } = inside()
      text.style.letterSpacing = `${spread(getComputedStyle(text.querySelector('tspan') ?? text))}em`
      if (!fits || !inside().fits) wrong.push(`in the drawing "${text.textContent}" leaves its box${fits ? ' where letters are wider' : ''}`)
      text.style.letterSpacing = ''
      const back = own.reduce((below, { fill }) => over(fill, below), behind(drawing.parentElement))
      const parts = text.querySelector('tspan') ? text.querySelectorAll('tspan') : [text]
      for (const part of parts) say(part.textContent!, contrast(over(colour(getComputedStyle(part).fill), back), back), 4.5)
    }
  }
  return [...wrong, ...[...pale].slice(0, 6)]
}
