// The slides: every one is on the page with its words, the PDF belongs to the drawing, and no file says who made it.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, test } from 'node:test'
import { insideOf, privateIn } from '../site/properties.ts'
import { lostIn, readSlides, slideFiles, slidesPage, wordsOf } from '../site/slides.ts'

const root = join(import.meta.dirname, '..'), slides = join(root, 'slides/paved-roads-slides')
const drawing = readFileSync(`${slides}.drawio`, 'utf8'), all = wordsOf(drawing)

describe('One public address', () => {
  test('After a talk: a visitor sees every slide, with its title and its words, and may take the files along', async () => {
    const { body } = slidesPage(), files = await slideFiles()
    for (const [i, words] of all.entries()) {
      const picture = `${String(i + 1).padStart(2, '0')}.webp`
      assert.match(body, new RegExp(`### ${i + 1}\\. .+ \\{ #slide-${i + 1} \\}\n\n<a class="slide" href="${picture}"[^>]*><img src="${picture}" [^>]*alt="Slide ${i + 1} of ${all.length}: [^"]+"></a>\n\n\\S`))
      assert.ok(words.length > 3, `slide ${i + 1} has its words`)
      assert.ok(files.has(`slides/${picture}`))
    }
    assert.match(body, /\]\(paved-roads-slides\.pdf\).*\]\(paved-roads-slides\.drawio\)/)
    assert.ok(files.has('slides/paved-roads-slides.pdf') && files.has('slides/paved-roads-slides.drawio'))
  })
  test('the page says before the first slide that they show the end state, and leads to what runs today', () => {
    const top = slidesPage().body.split('## The pitch')[0]!
    assert.match(top, /Every slide shows the end state/)
    assert.match(top, /\[What runs today\]\(\.\.\/look-up\/what-runs-today\.md\)/)
  })
  test('a slide is light enough for a phone: none is heavier than 100 kB', async () => {
    for (const [file, bytes] of await slideFiles()) if (file.endsWith('.webp')) assert.ok(bytes.length < 100_000, `${file} has ${bytes.length} bytes`)
  })
})

describe('The files belong together', () => {
  test('the PDF was made from this drawing: page for page the same words', () => {
    const { pages } = insideOf([`${slides}.pdf`]).get(`${slides}.pdf`)!, letters = (text: string) => text.replace(/[^\p{L}\p{N}]/gu, '')
    assert.equal(pages.length, all.length)
    all.forEach((words, i) => {
      const there = letters(pages[i]!), lost = words.join(' ').split(' ').map(letters).filter(word => word && !there.includes(word))
      assert.deepEqual(lost, [], `page ${i + 1} of the PDF is older than the drawing. Export it again with draw.io`)
    })
  })
  test('the PDF is more than a plain export: it has a title, every slide in its outline, and links from slide to slide', () => {
    const pdf = insideOf([`${slides}.pdf`]).get(`${slides}.pdf`)!
    assert.deepEqual(lostIn(pdf, all), [], 'a plain export of draw.io leaves this out. docs/do/change-this-handbook.md says more')
    // The same PDF as draw.io gives it, and then with one slide missing in the outline, or without a way out of slide 2.
    assert.deepEqual(lostIn({ ...pdf, said: [['Title', 'export3.html']], outline: [], leads: all.map(() => []) }, all), ['the title', 'the outline', 'the links from one slide to another'])
    assert.deepEqual(lostIn({ ...pdf, outline: pdf.outline!.filter(page => page !== 7) }, all), ['the outline'])
    assert.deepEqual(lostIn({ ...pdf, leads: pdf.leads!.with(1, []) }, all), ['the links from one slide to another'])
  })
  test('a slide without its line in words.md is refused', () => {
    assert.throws(() => readSlides('## Part\n\n1. **One.** Text.\n', '<diagram id="a"></diagram><diagram id="b"></diagram>'), /words for 1 slides, and the drawing has 2 pages/)
  })
})

describe('A file that says who made it is refused', () => {
  const folder = mkdtempSync(join(tmpdir(), 'handbook-properties-'))
  after(() => rmSync(folder, { recursive: true }))
  // Put together here, so that no address stands in this file.
  const address = ['leila', 'some-post.net'].join('@'), house = ['', 'home', 'somebody', 'slides'].join('/')
  const put = (name: string, bytes: string | Buffer) => { writeFileSync(join(folder, name), bytes); return join(folder, name) }
  const pdf = (name: string, info: string, more = '') => {
    let text = '%PDF-1.7\n'
    const starts = [`<< /Type /Catalog /Pages 2 0 R ${more} >>`, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 9 9] >>', `<< ${info} >>`].map((inside, i) => { const at = text.length; text += `${i + 1} 0 obj\n${inside}\nendobj\n`; return at })
    const end = text.length
    return put(name, `${text}xref\n0 5\n0000000000 65535 f \n${starts.map(at => `${String(at).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 5 /Root 1 0 R /Info 4 0 R >>\nstartxref\n${end}\n%%EOF\n`)
  }
  const picture = (name: string, code: string) => { execFileSync(join(root, '.venv/bin/python'), ['-I', '-c', `import sys\nfrom PIL import Image, PngImagePlugin\nimage = Image.new("RGB", (2, 2))\nexif = image.getexif()\n${code}`, join(folder, name)]); return join(folder, name) }

  test('our own slides say nothing about anybody', async () => assert.deepEqual(await privateIn([`${slides}.pdf`, `${slides}.drawio`]), []))
  test('harmless properties pass', async () => {
    assert.deepEqual(await privateIn([pdf('good.pdf', '/Title (Paved Roads) /Creator (draw.io) /CreationDate (D:20261225)'), picture('good.png', 'image.save(sys.argv[1], dpi=(96, 96))'), put('good.drawio', '<mxfile host="Electron" version="29.3.0"><diagram id="a"><mxGraphModel/></diagram></mxfile>')]), [])
  })
  test('an invented address in the properties of a PDF', async () => {
    const [said, ...more] = await privateIn([pdf('address.pdf', `/Title (Slides) /Subject (Questions to ${address})`)])
    assert.match(said!, /^address\.pdf: its properties have "Subject", and a personal e-mail address stands there\./)
    assert.ok(!said!.includes(address), 'the answer never repeats it')
    assert.equal(more.length, 0)
  })
  test('a name: whatever property it stands in, also one that nobody has heard of', async () => {
    for (const name of ['Author', 'Keywords', 'Company', 'LastSavedBy']) assert.match((await privateIn([pdf('name.pdf', `/${name} (Somebody Invented)`)])).join(), new RegExp(`"${name}", and we do not know that it is harmless`))
    assert.match((await privateIn([picture('artist.jpg', 'exif[0x013B] = "Somebody Invented"\nimage.save(sys.argv[1], exif=exif)')])).join(), /"Exif Artist"/)
    assert.match((await privateIn([picture('artist.webp', 'exif[0x013B] = "Somebody Invented"\nimage.save(sys.argv[1], exif=exif)')])).join(), /"Exif Artist"/)
    assert.match((await privateIn([picture('author.png', 'text = PngImagePlugin.PngInfo()\ntext.add_text("Author", "Somebody Invented")\nimage.save(sys.argv[1], pnginfo=text)')])).join(), /"Author"/)
  })
  test('a folder', async () => {
    assert.match((await privateIn([pdf('folder.pdf', `/Title (${house})`)])).join(), /"Title", and a folder of a computer stands there/)
    assert.match((await privateIn([put('folder.drawio', `<mxfile host="Electron" type="${house}"><diagram id="a"/></mxfile>`)])).join(), /"type", and a folder/)
  })
  test('where a picture was taken, and a second list of properties inside a PDF', async () => {
    assert.match((await privateIn([picture('place.jpg', 'exif[0x8825] = {1: "N"}\nimage.save(sys.argv[1], exif=exif)')])).join(), /"Exif GPSInfo"/)
    assert.match((await privateIn([pdf('second.pdf', '/Title (Slides)', '/Metadata 3 0 R')])).join(), /"Metadata"/)
  })
  test('in a drawing also what is packed: a picture inside it, or a whole page', async () => {
    const packed = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg"><text>${address}</text></svg>`).toString('base64')
    assert.match((await privateIn([put('inside.drawio', `<mxfile host="Electron"><diagram id="a"><mxCell style="image=data:image/svg+xml,${packed};"/></diagram></mxfile>`)])).join(), /a personal e-mail address stands in it/)
    assert.match((await privateIn([put('packed.drawio', '<mxfile host="Electron"><diagram id="a">7VpbU9s4FP41</diagram></mxfile>')])).join(), /"a packed page"/)
  })
})
