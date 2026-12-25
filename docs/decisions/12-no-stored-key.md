---
kind: understand
says: "Workflows sign in with who they are, each time, and no key is stored on GitHub."
owner: security
look-again: 2027-06-24
needs: []
---

# No robot keeps a key for GitHub

## What we do

No workflow has a stored key. It proves who it is, and GitHub gives it a right that ends within the hour. Only Pave and `pave-approval` have a key for GitHub, and it lies in a key service that signs and never shows it.

## Why

A stored key works for whoever has copied it, for as long as nobody notices. In most of the large thefts of the last years somebody read a key out of a workflow. What is not there can't be read.

## What else we looked at

- **Octo STS.** A service of others that gives out such short rights. A good idea, and one more place that can act in our name.
- **A key in GitHub's own store for secrets.** Whoever runs in that job can copy it, for good.
- **An account for a robot, with a password.** Nobody answers for it, and it never leaves.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026. GitHub calls its part of this a preview, so it can still change.

## When we look again

When GitHub ends the preview, or changes it. Our second way is a key in the key service.
