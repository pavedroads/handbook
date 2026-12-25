# Design

## Context

The site is built from six repositories: this one, and the wiki of each of our five teams (`org/wikis`). All of it is plain Markdown in Git, and public. Members of a team change their wiki without asking anybody, so what comes from there is a guest in our build.

## Goals / Non-Goals

**Goals:** one place to look. A machine finds a wrong page before a person does. Somebody new needs nobody to explain the platform.

**Non-Goals:** how one app works, which stands in its own `docs/`. How the organisation is kept going, which stands in `team-platform/org/`. Pages that only employees can read: at work that needs a paid plan of GitHub, or the portal.

## Decisions

**Zensical makes the site, at one exact version.** Its makers also made the best-known theme for MkDocs, and it reads the same pages. It is still a beta. So we write only Markdown that GitHub shows as well, and could change the tool without touching a page. Looked at:
- MkDocs itself: no full release since August 2024, and its next version drops plugins.
- Docusaurus: its pages can hold programs, and that is what we want to keep out.
- GitHub's own wiki: nobody can read a change first, and each repository has its own search.

**All six are built together,** because only that gives one search. Looked at: a site for each team and a search service over all of them, one more thing to run.

**Pages from contracts are made at every build and never stored.** A stored copy gets old, or somebody mends it in the wrong place. Each says at the top which file it comes from.

**A wiki is read in a job that has no rights, and another job publishes.** The first one takes Markdown and PNG, JPEG or WebP, and nothing else. It reads a page with the same reader that makes the site, and does not search for `<`. So it also sees a link that starts a program. An SVG picture can hold a program, so a wiki can't bring one. Looked at: cleaning the HTML and showing the rest. One hole in the cleaner, and a stranger's program runs under our name.

**A page of a wiki is read without the parts that let it bring HTML.** The reader of the site can take HTML and attributes out of a page. For the pages of a wiki we switch both off, so a tag comes out as words. Then we look at what was made, tag by tag, and let only a short list go on. Two locks, because either of them could have a hole. HTML that somebody from Platform has read is not possible yet: today no HTML gets in at all, which is stricter than the spec.

**The last good version of a page comes from Git.** The site stores nothing of its own: it goes back through the versions of that page until one may be shown, 30 at most, and writes at the top that it is an older one. Does GitHub not give us a wiki, the site takes back what it showed last, from its own public address. Looked at: a branch with good copies. It needs a job that may write, and that job would read what strangers wrote.

**The title of a page becomes plain words.** Zensical writes a title into the menu of every page as it stands. With a tag in a title, one wiki could have changed the whole site. The tooltips of Zensical (`content.tooltips`) are switched off for the same reason: they write the title of a link, and a long name in a menu, into the page as HTML when the mouse rests on it. A real mouse in the test found both.

**What Platform has read stands in a list in this repository:** the page and the digest of exactly this text. So a yes to HTML is a pull request like any other, and one changed letter ends it.

**The page of the API shows each call with an example to copy.** It can't try one, because the platform has no public address. Whoever wants to try it uses `pave`, with `--plan`.

**The start goes through Pave.** The workflow of a wiki can reach its own repository only. So it leaves a request in its run (`specs/pave-api`), Pave finds it within a minute and starts the build here. Several changes in a row become one build. Once an hour everything is built anyway, in case a request got lost. Pave does not pass a request on yet, so until then a wiki is up to an hour behind.

**Every example says how it is tried:** run it, check it against its contract, or only show it with a reason. The ones that are run use the practice names of `golden-paths/paths`, and `--plan` where a command would make a repository every night.

**The address is `pavedroads.dev`, on GitHub Pages.** An owner sets it up once, by hand, with the steps in `team-platform/org/`. Its records let only Let's Encrypt issue certificates, because GitHub takes them from there. Until that day the site has the address that GitHub gives us. Links inside the site name neither, so no page changes then. Looked at: one name for the handbook and one for the schemas, which is more to keep for nothing.

**The slides are one drawing in this repository,** with the PDF that draw.io made from it, and a page with their words, so that the search finds them. A check of text can't see into a PDF. So the build reads its words and properties, and looks for private things there too. The pictures on the page are made from the PDF at every build, 64 in six seconds. Looked at: keeping them in Git, where each new version of the slides would leave 4 MB behind for good.

**A page for each decision, numbered, in this repository.** Looked at: decisions in the wiki of Platform. They bind every team, so another person has to read them first, and a wiki does not ask for that.

## Risks / Trade-offs

- [Zensical stays a beta or ends] → The pages stay as they are. We look at it again every half year.
- [A guest page looks like ours and asks for a password] → No form and no program can come from a wiki, and each page of a wiki names its team at the top.
- [One change in a contract breaks thirty examples] → One card for one cause, with the list of pages.
- [The first day works for us, and not for somebody new] → We count it only when somebody new did it.

## Not tried yet

- Zensical with pages from six repositories: one search, and a button that opens the right file in the right one.
- Ten minutes from a change in a wiki to the site.
- Whether our reader finds every kind of HTML and every link that starts something.
- Running the examples of a page by themselves.
- The domain. A `.dev` address opens only with a certificate, and GitHub gets one only after the domain points there.
- The first day with a real person.
