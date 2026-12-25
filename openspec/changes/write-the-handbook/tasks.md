# Tasks

A task gets its tick when its whole test has passed. Each open one says what is missing, and often what was seen already.

## 1. Try what nobody has tried

- [x] 1.1 Build a site with Zensical from this repository and two wikis. See that one search finds pages of all three, and that the button on a page opens its file in the right repository. Seen 2026-12-25: the site is built from this repository and all five wikis. A search for "payout file" shows the page of Settlement and one of ours in one list (`test/browser/wikis.test.ts`), and the pen on a page of a wiki opens its file in the repository of that team.
- [x] 1.2 Collect 100 pages that hide HTML, or a link that starts something. The test passes when our reader finds every one, and lets 100 harmless pages through. Seen 2026-12-25: 121 of 121 nasty pages are refused, and 169 harmless ones pass, among them 53 that only look like trouble (`test/guests.test.ts`). A real browser opened, touched and searched all of them, and nothing ran.
- [x] 1.3 Let a wiki ask Pave for a build. Compare the time until the page is there with the 10 minutes that we promise. Seen 2026-12-25: a line in the wiki of Checkout was changed at 04:29:24. Its run left the request, Pave started the build at 04:30:41, and at 04:36:41 the public site showed the line. That is 7 minutes and 17 seconds at most, because nobody looked earlier.
- [ ] 1.4 Run all commands of one page by themselves, with a practice app. Break one step, and see that the run names it. Open: the commands of every page run by themselves against the stand-in of `specs`, and a broken one is named with its page and its line. With a real practice app nobody has tried it.

## 2. One site

- [x] 2.1 Read the wikis in a job without rights, and publish in another. Test that the first one can neither publish nor read a secret. Seen 2026-12-25: `site.yml` reads the wikis in a job that may only read and gets no secret, and another job publishes (`test/wikis.test.ts`).
- [x] 2.2 Put a script, a form, an SVG picture and a setting into a wiki. See that none of them reaches the site, and that none ran during the build. Seen 2026-12-25: a whole site was built with a wiki full of them. No script, form, SVG picture or setting was in it, and the program for our build never ran (`test/wikis.test.ts`, "Somebody has Ben's account").
- [ ] 2.3 Break one page. See that its last good version stays, that all others go on, and that the team has a card. Open: the last good version stays, all other pages go on, and the run and the page about the teams name the line (`test/wikis.test.ts`). The card for the team is missing.
- [ ] 2.4 Switch Pave off for an hour, and change three wikis. See that the site answers all the time, and that all three changes are there an hour after Pave is back. Open: while GitHub does not give us a wiki, its pages stay (`test/wikis.test.ts`). An hour without Pave has not been tried.
- [x] 2.5 Publish `/schemas/` and `/evidence/`. Each night a test asks for every address and compares the answer with the file in `specs`. Seen on 25 December: `node site/live.ts` asked the public site for 295 addresses, and each file was the one of `specs`. It runs after each publishing and each night.
- [x] 2.6 Publish the slides under `/slides/`, as one file and as a page with their words. Put an invented address into the properties of a test file, and see that it is refused. Seen on 25 December: `/slides/` shows all 64 with their words. A PDF with an invented address in its properties was refused, and so were a name, a folder and a place in seven other files.
- [ ] 2.7 By hand, by an owner, once: prove `pavedroads.dev` to GitHub, write into its records who may issue certificates and that it sends no mail, and only then point it there. See that GitHub calls it proven, and that `www` leads to the site. Until then the site stands at the address that GitHub gives us. Open: it waits for the owner.
- [ ] 2.8 Close a practice team. See that its pages stay, and that each one names the team to ask now. Open: each page of a team that has ended says so and leads to the list of who answers now (`test/wikis.test.ts`). No practice team has been closed yet.

## 3. Pages made from the contracts

- [x] 3.1 Make the pages for commands, exit codes and the API. Add a flag to the contract, and see that its page shows it. Seen on 25 December, by the test "A new flag".
- [x] 3.2 Make the pages for every kind of file, for the rules, the types and the paths. Compare their number with the files they come from. Seen on 25 December: as many pages as cards, and a test counts them each time.
- [x] 3.3 Edit a made page by hand. The change is refused, and the answer names the file to change. Seen on 25 December, by the test "Tom mends the wrong file".
- [ ] 3.4 Write a page for each refusal that Pave can give. Take one away, and see that the next version of Pave can't go out. Open: every refusal has its page, and a test here reads which pages our other repositories name. The check in `platform-pave` before a version is missing.
- [x] 3.5 Say on one page how a repository is called, and lead there from every page where somebody asks. Put an old name into a link, and a second explanation into another page. See that both are refused. Seen on 25 December, by the tests "Owen looks for the code of payments" and "a link to one of our repositories leads straight there".

## 4. Pages that people write

- [ ] 4.1 Write one page for each path, for a new team and for going back a version. A test runs the steps of each one from top to bottom. Open: the pages are there, and their commands run in a row against the stand-in. For the first morning a test plays the steps between them too: files, Git and the tests of the app. For the paths it does not yet.
- [ ] 4.2 Write "Where to write what". Take ten pages that exist, and see that each stands where this page says. Open: nine of ten stood there. The tenth, `add-an-image.md`, lies at the top of `platform-images` and not in `docs/`.
- [ ] 4.3 Try every example each night. Put an old word into a page, and see that a card names the page and the line in the morning. Open: the test names the page and the line of an old word, on each pull request and each night. The card is missing.
- [x] 4.4 Write the answers to the 65 questions, each with its test. The page shows an answer without a test as a no. Seen on 25 December: the public page says that 44 of 65 have passed, and lists the other 21 first. A day without a proof is refused, and when a test gets another name, its answer counts as no by itself. A test tries both.
- [ ] 4.5 Give each page an owner and a day. Let one day pass, and see that a card comes and that the page says so. Open: the page says so by itself. The card is missing.
- [x] 4.6 Move a page. A test follows every link on the site each night, and finds none that is broken. Seen on 25 December: a link to a page that had moved stopped the build, and `node site/live.ts` followed every link of the public site and found none broken. It does so each night.

## 5. The first day

- [ ] 5.1 Write the page for leads, the first week of a new lead, and how somebody learns to read the changes of others. Follow the first one for an invented person, and see that every right works on the first morning, their yes included. Open: the pages are there. Nobody has followed one for an invented person yet.
- [ ] 5.2 Write the tutorial, and let the night run of `platform-golden-paths/paths` play it: each night on the practice app that stays, once a month from the first page to the last. See that each step ends as its page says, and that nothing runs after the last page. Open: the tutorial is there. Each night a test plays its first morning as the pages say, with the code that a new app begins with, and what needs Pave goes to the stand-in. The night run on a real app does not start by itself yet.
- [x] 5.3 Put "This did not work" on every page. Test that the issue names the page and its version, and lands in Platform's Inbox. Seen on 25 December: issue 32, opened with the link of a page, named the page and its version. It stood in Platform's Inbox after 20 minutes, with the next run of `people.yml`, and nobody moved it.

## 6. Decisions

- [x] 6.1 Write the check for the six headings. A page with an empty one is refused. Seen on 25 December: a decision without "What else we looked at" was refused, with that heading.
- [x] 6.2 Write a page for each decision that the owner has agreed to. Compare them with the list on the slides, so that none is missing. Seen on 25 December: sixteen on the slide "Decisions for you", and sixteen pages about the same sixteen things.
- [ ] 6.3 Let the day of one decision pass, and publish a version that another one waits for. See that a card comes for both. Open: no card can come yet.

## 7. What needs other people, and waits for them

- [ ] 7.1 Give the pages of 4.1 and 4.2 to three people who never did this before. It passes when each has finished one path, and knows where ten things belong, without a question to Platform. Open: it waits for three people.
- [ ] 7.2 Let a lead prepare a first day with our page, for a person who has never seen the platform. It passes when that person's change is live on that day, and every place where they got stuck is mended. Open: it waits for a lead and a new person.
