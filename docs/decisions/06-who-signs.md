---
kind: understand
says: "The build signs what it built, our scanner Porthos what it looked at, and pave-approval what a person agreed to."
owner: security
look-again: 2027-06-24
needs: [signatures, yes-page]
---

# Whoever saw it signs it

## What we do

Each signature comes from whoever saw the thing itself. The shared build signs what it built. Porthos, our scanner, signs "ready", for 48 hours. `pave-approval` signs the permit after a person said yes. Production starts nothing without the first and the last.

A date is checked when a person decides, never when a machine starts.

## Why

- No single place can open production. Whoever breaks into GitHub has the first signature and not the permit. Whoever breaks into Pave has neither.
- A program that starts again at night must not stand still because a paper has run out. So "ready" ends after 48 hours for the person who decides, and counts for nothing at the start.

## What else we looked at

- **One signature at the end, for everything.** Then its key opens everything, and nobody sees what it stands for.
- **Trusting what stands in Git.** Whoever can write in Git could then start anything.
- **Signing on a laptop.** Nobody can say what else was on that laptop.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When Kubernetes can check such signatures without a program of its own.
