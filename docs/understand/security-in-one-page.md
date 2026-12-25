---
kind: understand
says: What an engineer has to know about security, on one page.
owner: security
look-again: 2027-03-25
needs: [signatures, walls, yes-page, passes, dependabot]
---

# Security in one page

You do not have to be an expert. Most of it comes with the platform. This page says what is done for you, and the few things that only you can do.

## What is done for you

- Your program runs without rights, on a disk that it can't write. ([SEC-07](../rules/sec-07.md))
- Nobody can call it until a line in your file opens a door. ([SEC-06](../rules/sec-06.md))
- Its calls from one machine to another are encrypted. Each call shows a pass, and the app that is called checks who it is and what they may do.
- It gets its own database, which no other app can open.
- Its image is built, listed and signed by us. ([SEC-01](../rules/sec-01.md), [SEC-02](../rules/sec-02.md))
- Known flaws in its packages come to you as a ready pull request. ([SEC-04](../rules/sec-04.md))

## Two locks on production

![An image starts in production only when two signatures fit: the one of the shared build, and the permit of the approval machine.](../drawings/two-locks.svg){ .wide }

| Lock | Who signs | What it proves |
|---|---|---|
| The build record | the shared build, on GitHub | this image was made from `main` of this repository, by our own build |
| The permit | the approval machine, after a person said yes | this version may run in this app, in production |

Production checks both at every start, also without the internet. Whoever breaks into GitHub opens the first lock and not the second. Whoever breaks into Pave opens neither.

## What only you can do

1. **Keep secrets out of the code.** Also out of tests, screenshots and chats. If one got out, [change it first](../no/something-private.md), clean up later.
2. **Do not trust what comes in.** Check each value where it enters your program: its form, its length, and whether this caller may ask for this thing. The door says which app calls. It does not say which refund they may see.
3. **Write no private data into a log line.** No name, no account number, no token. We hide what we recognise, and we do not recognise everything.
4. **Do one thing once.** The same message or call can come twice. For money, a second time must change nothing.
5. **Read the changes of others as if the writer's laptop were stolen.** Usually it is not. [What to look at](../learn/read-along.md) helps.
6. **Say it when something is odd.** A yes that you did not expect, a key that you did not add: [stop it alone](../do/that-was-not-me.md). Nobody will laugh about a false alarm.

## Card numbers

We never see one. A guest types it on the page of the card processor, and we get a token. If you ever find a card number in one of our systems, tell Security at once, and do not copy it anywhere, also not into the message.

## Packages of others

- A new version waits seven days before we take it, unless it closes a flaw that we have. Most bad packages are found within days.
- Exact versions, with a lock file.
- Before you add a package, ask whether ten lines of your own would do.

## What it does not stop

We want you to know the limits:

- a package that somebody made bad on purpose, inside an honest build
- a maker of a base image who was broken into
- somebody who holds the whole machine, with everything on it

Against these we have copies, records and a small number of packages. That makes them rarer, not impossible.

## Where the exact rules stand

[The ten rules](../rules/index.md), each with the point of PCI DSS that it comes from in [security-guardrails](https://github.com/pavedroads/security-guardrails).
