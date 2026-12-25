// Shows the built site on this computer: npm run serve, then http://127.0.0.1:8123/handbook/
// Like GitHub Pages it answers below /handbook/ and gives 404.html for a page that is not there.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.xml': 'application/xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf'
}

/** base is /handbook/ today, and / on the day the site has a name of its own. */
export function serve(folder: string, base: string, port = 0): Promise<{ address: string, close: () => void }> {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url!, 'http://x').pathname)
    if (!path.startsWith(base)) return void response.writeHead(404).end('nothing outside the site')
    let file = join(folder, normalize(`/${path.slice(base.length)}`))
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!path.endsWith('/')) return void response.writeHead(301, { location: `${path}/` }).end()
      file = join(file, 'index.html')
    }
    const found = existsSync(file)
    if (!found) file = join(folder, '404.html')
    response.writeHead(found ? 200 : 404, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
  })
  return new Promise(ready => server.listen(port, '127.0.0.1', () => {
    const { port: at } = server.address() as { port: number }
    ready({ address: `http://127.0.0.1:${at}${base}`, close: () => server.close() })
  }))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { address } = await serve(join(import.meta.dirname, '../.made/site'), '/handbook/', 8123)
  console.log(`The site is at ${address}. Ctrl+C ends it.`)
}
