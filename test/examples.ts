// The examples on a page. Before each one stands a comment that says how it is tried.
export type Example = { page: string, at: string, how: string, text: string }

export const examplesOf = (page: string, body: string): Example[] => [...body.matchAll(/(?:^ *<!-- try: ([^\n]*?) -->\n)?^( *)```\w*\n([\s\S]*?)\n *```$/gm)].map(found => ({
  page, at: `docs/${page}, line ${body.slice(0, found.index).split('\n').length} below its facts`, how: found[1] ?? '',
  text: found[3]!.split('\n').map(line => line.slice(found[2]!.length)).join('\n')
}))
