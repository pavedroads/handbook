---
kind: understand
says: "Dependabot opens the pull requests, from one file in org. An agent helps when a test fails."
owner: platform
look-again: 2027-06-24
needs: [agents, model, dependabot]
---

# Dependabot brings new versions

## What we do

Dependabot opens a pull request for each new version of a package, an image or an action. One file in `org` sets it up for every repository. When a test fails with the new version, our agent `upkeep` proposes the mending.

A new version waits seven days, unless it closes a flaw that we have.

## Why

- Most break-ins use a flaw that has had a fix for weeks. So the fix has to come by itself.
- Most bad packages are found within days. So seven days keep nearly all of them out.
- Dependabot is part of GitHub: no program to run and no key to keep.

## What else we looked at

- **Renovate.** It can do more. It needs a program that runs, and a key that may write in all repositories.
- **An agent for everything.** It costs money for each run, and for "take 1.2.4 in place of 1.2.3" nobody has to think.
- **Once a month, by hand.** Then the day with the most work is also the day with the most risk.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When more than one in five of its pull requests is closed without a merge.
