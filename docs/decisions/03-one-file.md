---
kind: understand
says: "A team writes one app.yaml for all environments, with one block for each component."
owner: platform
look-again: 2027-12-24
needs: []
---

# One file for each app

## What we do

A team describes its app in one file, `app.yaml`. It has one block for each component, and it holds for all environments. Pave makes the full description for each environment from it.

## Why

- Whoever reads it sees the whole app on one screen: who may call it, whom it calls, what it keeps.
- Everything has a safe default. So a line in the file means that somebody wanted something, and a reader looks at it.
- What differs in production stands below `environments`, beside the thing itself. Nobody compares three files to find out what is special.

## What else we looked at

- **One file for each environment.** They drift apart, and nobody knows which difference is on purpose.
- **The description that Kubernetes takes.** For one app that is about 30 objects and more than 2,000 lines. Nobody reads that before a yes.
- **A form in the portal.** What is clicked has no history and no second reader.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When more than one app in ten needs something that the file can't say.
