// A page for each signed statement: who says it, what stands in it, how long it counts, and who asks for it.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { words } from '@pavedroads/specs'
import { specs, tablesOf } from './contracts.ts'
import type { Page } from './pages.ts'

type Statement = {
  title: string, says: string, needs: string[]
  /** Who signs, where it lies, how long it counts, who asks for it. */
  facts: [string, string, string, string]
  /** For the statements of our own: the tables, each with the part of the schema behind it. */
  parts?: [title: string, place: string][]
  examples?: [title: string, file: string][]
  more: string[]
}

const shared = '[our shared build](https://github.com/pavedroads/workflows), and nobody else'

const statements: Record<string, Statement> = {
  'build-record': {
    title: 'The build record', says: 'Who built this image, from which code, and when.', needs: ['create'],
    facts: [shared, 'at GitHub, with the repository that the code comes from', 'for good', 'Porthos before it looks, the page for the yes, and each cluster at every start'],
    more: [
      '## What stands in it', '', 'The form is not ours. It is [SLSA provenance](https://slsa.dev/spec/v1.1/provenance), and GitHub writes it. We read four things:', '',
      '| We read | It has to be |', '|---|---|', '| the image | exactly this one, by its digest |', '| the repository | the one of this app. An older image may carry [the name of before](../../../look-up/repositories.md#how-they-are-called) |', '| the branch | `main`, for staging and production |', '| the workflow that signed | our shared build, in a version that stands on [the list](https://github.com/pavedroads/guardrails) |', '',
      'So an image that somebody built on a laptop has none. Nor has one that comes from the right repository through another workflow.', '', '## Check it yourself', '', 'You need [cosign](https://github.com/sigstore/cosign), and no sign-in. This one is real, version 1.0.0 of refunds. It says `pavedroads/refunds`, because the repository was called so when the image was built:', '',
      '```console', '$ cosign verify-attestation \\', '    --type https://slsa.dev/provenance/v1 \\', '    --certificate-identity https://github.com/pavedroads/workflows/.github/workflows/app.yml@refs/tags/v1.0.1 \\', '    --certificate-oidc-issuer https://token.actions.githubusercontent.com \\', '    --certificate-github-workflow-repository pavedroads/refunds \\', '    --certificate-github-workflow-ref refs/heads/main \\', '    ghcr.io/pavedroads/refunds@sha256:08a9eed16e43aee933ae672d7ad40246ded8a9bc27a00d28bdd22609c2e5adf3', '```', '',
      'It says which checks were made, and then the statement itself, in base64. We ran it on 25 December 2026, with nobody signed in.', '',
      'Never leave out the line with `main`. The test copy of a pull request is built and signed the same way, and maybe nobody has read that change yet.', '',
      'With a GitHub account, any one, it is shorter. The page of each version on GitHub has the line ready to copy, under "Is it ours?".', ''
    ]
  },
  'parts-list': {
    title: 'The parts list', says: 'Every package that is inside this image.', needs: ['create'],
    facts: [shared, 'at GitHub, with the repository that the code comes from', 'for good', 'Porthos, when it looks for flaws'],
    more: ['## What it is for', '', 'On the day when a package turns out to be bad, somebody asks: where do we have it? The lists answer in a minute, for every image that we ever built.', '', 'The form is not ours. It is [SPDX 2.3](https://spdx.github.io/spdx-spec/v2.3/), written by the program Syft.', '']
  },
  copy: {
    title: 'The copy', says: 'This image is somebody else\'s work. We checked who made it, and copied it.', needs: ['copies'],
    facts: ['the workflow [`copy.yml` in images](https://github.com/pavedroads/images), and nobody else', 'beside the image, in the registry', 'for good. When its maker ends the version, the card of the image says so', 'each cluster, before it starts a program that is not ours, and the shared build, before it builds on a base'],
    parts: [['What stands in it', '']], examples: [['Example', 'copy']],
    more: ['A copy never says that we built the image. It says that we knew the maker when we took it.', '', '## Check it yourself', '', 'You need [cosign](https://github.com/sigstore/cosign), and no sign-in. This one is real:', '',
      '```console', '$ cosign verify-attestation \\', '    --type https://pavedroads.dev/evidence/copy/v1 \\', '    --certificate-identity https://github.com/pavedroads/images/.github/workflows/copy.yml@refs/heads/main \\', '    --certificate-oidc-issuer https://token.actions.githubusercontent.com \\', '    ghcr.io/pavedroads/images/node-26:2026.12.25', '```', '',
      'It says which checks were made, and then the statement itself, in base64. We ran it on 25 December 2026, on a computer that had never signed in anywhere.', '']
  },
  ready: {
    title: 'Ready', says: 'Porthos looked at this image, and nothing stops a release.', needs: ['porthos'],
    facts: ['the workflow [`look.yml` in porthos](https://github.com/pavedroads/porthos). When Porthos does not answer, two named people, one of them from Security', 'at GitHub, with the repository porthos', '48 hours, because new flaws become known every day', 'Pave when you ask for production, and the page when somebody says yes. Never a cluster when it starts a program: what runs keeps running'],
    parts: [['What stands in it', '']], examples: [['Example', 'ready'], ['Example: with an exception', 'ready-with-an-exception'], ['Example: nobody looked, and two people stood in', 'ready-nobody-looked']],
    more: ['It never lists an open flaw. Anybody can read it, and the wrong people would read it first.', '', 'You read that it is missing or too old? [What to do now](../../../no/nobody-looked-at-it.md).', '']
  },
  permit: {
    title: 'The permit', says: 'A person agreed that this may be in this place.', needs: ['yes-page'],
    facts: ['the approval machine, after a person touched their key. Its signing key never leaves it', 'beside the image, in our own registry', 'an app: until the next version. A look inside: 60 minutes. A secret: 10 minutes', 'the production cluster, at every start, also without the internet'],
    parts: [['For an app', 'app'], ['For a package of the clusters', 'package'], ['For a look inside', 'look'], ['For a new secret', 'secret']],
    examples: [['Example: an app', 'permit-app'], ['Example: while Pave was down, so two people said yes', 'permit-app-while-pave-was-down'], ['Example: a look inside', 'permit-look'], ['Example: a new secret', 'permit-secret'], ['Example: a package of the clusters', 'permit-package']],
    more: ['Pave can\'t sign one. So whoever breaks into Pave still puts nothing live.', '', 'It names the cell file and its SHA-256: a yes is for exactly the text that somebody read. When one letter changes, the yes is gone.', '']
  }
}

const types: Record<string, string> = { 'build-record': words.statements.buildRecord, 'parts-list': words.statements.partsList, copy: words.statements.copy, ready: words.statements.ready, permit: words.statements.permit }

function page(name: string, { title, says, needs, facts, parts = [], examples = [], more }: Statement): Page {
  const schema = `contracts/evidence/v1/${name}.schema.json`
  const [signs, lies, counts, asks] = facts
  const body = [
    `# ${title}`, '', says, '',
    '| You may ask | The answer |', '|---|---|', `| Who signs it | ${signs} |`, `| Where it lies | ${lies} |`, `| How long it counts | ${counts} |`, `| Who asks for it | ${asks} |`, `| Its type | \`${types[name]}\` |`, '',
    ...more.slice(0, parts.length ? 2 : more.length),
    ...parts.flatMap(([heading, place]) => tablesOf(schema, place, heading)),
    ...examples.flatMap(([heading, file]) => [`## ${heading} { data-search-exclude }`, '', '```json', readFileSync(join(specs, `contracts/evidence/v1/examples/${file}.json`), 'utf8').trimEnd(), '```', '']),
    ...(parts.length ? more.slice(2) : []),
    ...(parts.length ? ['## For programs', '', `The same as JSON Schema: [${name}.schema.json](../../../schemas/evidence/v1/${name}.schema.json). [specs](https://github.com/pavedroads/specs) also has a function that says why a statement does not count.`, ''] : [])
  ]
  return { file: `evidence/${name}/v1/index.md`, kind: 'look-up', title, says, needs, madeFrom: parts.length ? { repository: 'specs', file: schema } : { repository: 'handbook', file: 'site/evidence.ts' }, body: body.join('\n') }
}

export function evidencePages(): Page[] {
  for (const [key, type] of Object.entries(words.statements)) if (!Object.values(types).includes(type)) throw new Error(`specs has a new statement, ${key}. Give it a page in site/evidence.ts.`)
  const list: Page = {
    file: 'evidence/index.md', kind: 'look-up', title: 'Signed statements', says: 'Five sentences about an image, each with a signature that nobody else can make.', needs: [], madeFrom: { repository: 'handbook', file: 'site/evidence.ts' },
    body: ['# Signed statements', '', 'We trust no name and no tag. We trust statements about one exact image, signed by the one program that may say it. A machine checks them, and so can you.', '',
      '| Statement | It says | How long it counts |', '|---|---|---|', ...Object.entries(statements).map(([name, { title, says, facts }]) => `| [${title}](${name}/v1/index.md) | ${says} | ${facts[2].split('. ')[0]!.split(', ')[0]} |`), '',
      'Each one has the form of an [in-toto statement](https://in-toto.io): what it is about, its type, and what it says. Signed with [Sigstore](https://www.sigstore.dev).', '',
      '!!! info "A date is read when a person decides"', '', '    Never when a machine starts. If it were, a day without Porthos would stop programs that run well.', ''].join('\n')
  }
  return [list, ...Object.entries(statements).map(([name, statement]) => page(name, statement))]
}
