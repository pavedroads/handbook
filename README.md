# handbook

How to learn, do, look up and understand everything on the platform, from the invitation to a first change live on the same day. What it promises, and how far it is: [the spec](openspec/changes/write-the-handbook/proposal.md), [how it is built](openspec/changes/write-the-handbook/design.md), and [what is done and what is not](openspec/changes/write-the-handbook/tasks.md). What of the whole platform was seen running, and how: [What runs today](https://pavedroads.github.io/handbook/look-up/what-runs-today/).

**Read it at <https://pavedroads.github.io/handbook/>.** Later its address is `pavedroads.dev`. That name is ours, and shows only a page of the registrar for now.

It is for everybody who builds on the platform, and most of all for somebody on their first day. When `pave` says no or an alarm rings, the address in the message leads to a page here.

## Try it in five minutes

You need Node 26 and Python 3.12, on Debian and Ubuntu with the package `python3-venv`.

```console
$ npm ci --ignore-scripts
$ npm run tools       # Zensical, the program that makes the site, into .venv/
$ npm run build
$ npm run serve       # then open http://127.0.0.1:8123/handbook/
```

Two commands try it:

- `npm test` builds the site for both addresses and follows every link. It also looks at the language. And it types the commands of the pages: the real `pave` asks a small program that plays Pave. It does not type all of them. Four blocks need a laptop or a real app. A command inside a sentence is only named there. Of these it checks the words.
- `npm run look` opens every page in a real browser: phone and big screen, light and dark, and with the keyboard only. It opens no window. Get the browser once, with `npx playwright-core install chromium-headless-shell`.

## What is where

| Folder | What is in it |
|---|---|
| `docs/` | the pages, plain Markdown. `docs/nav.yaml` holds their order |
| `runs.yaml` | what runs today. A page that needs something else says so at its top, by itself. The commands on a page count as well, so nobody has to remember them |
| `pictures.yaml` | the pictures on the same page: what each one shows, also for people who can't see it, when it was taken, and what is invented in it. The files lie in `docs/pictures/` |
| `questions.yaml` | 65 questions to ask any platform, our answers, and the test behind each. Its top says how to add a day |
| `slides/` | the slides: the drawing, the PDF that draw.io made from it, and what we say to each slide |
| `site/` | puts the site together, and makes the pages that nobody writes by hand: the 65 questions, commands, the API, contracts, types, exit codes, repositories, images, signed statements. `site/wikis.ts` brings in the wikis of our teams, and `site/guests.py` says what may not come with them |
| `drawings/` | the program that draws. `npm run drawings` writes the pictures |
| `parts/` | the few parts of Zensical's look that we changed |

[Change this handbook](docs/do/change-this-handbook.md) says how to mend a page or to write one.

## How it is released

There are no versions. What is on `main` is on the site ten minutes later ([site.yml](.github/workflows/site.yml)). So is a change in the wiki of a team: its run asks Pave for a new build.

## Where the rest is written

The contracts between the repositories stand in [specs](https://github.com/pavedroads/specs).

This repository belongs to Platform. It is one of several that make up [Paved Roads](https://github.com/pavedroads), a small and complete example of a developer platform. Licence: [MIT](LICENSE). The files in `parts/` come from [Zensical](https://github.com/zensical/ui) (MIT).
