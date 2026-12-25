---
kind: understand
says: "Distroless images for Java and Node, copied and signed again by us."
owner: security
look-again: 2027-06-24
needs: [custom]
---

# Base images without a shell

## What we do

Java and Node apps stand on Google's distroless images: the language and nothing else, no shell. We copy each one into our own store, look at it and sign it. For the type `custom` there is Debian 13. Python is not on the list yet.

## Why

What is not in an image can't have a flaw, and can't help somebody who broke in. A shell is the first thing such a person looks for.

The makers mend them fast: Java's October fixes were in on the day they came out. They cost nothing.

## What else we looked at

- **Chainguard's images.** Very small and very fast. The free ones have only the newest version, so an old Java costs money.
- **Alpine.** Small, but it stands on another C library, and some programs act differently on it.
- **Images that we build ourselves.** Then every flaw in them is our work, each week.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When a team wants to use Python, or when a base ends. The card of each base names its month.
