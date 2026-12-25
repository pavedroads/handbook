---
kind: do
says: Nothing starts that our own shared build did not make and sign. What to do when it says no.
owner: security
look-again: 2027-03-25
needs: [signatures, dependabot]
---

# SEC-01: only images that carry our signature

<!-- facts: guardrails/rules/sec-01.yaml -->

## Why

Whoever gets into one place, such as our registry, must not be able to run a program of theirs with our customers' money. So a name and a tag count for nothing. Only the signature of our shared build does, and each cluster checks it at every start.

## When it says no

You read: "This image does not carry our signature."

- **You built it on your laptop and pushed it.** Such an image never starts, in no cluster. Merge your change, and let the shared build make it.
- **Your `ci.yml` calls the shared build by a branch, or in an old version.** Use a version that stands on the list. Dependabot opens the pull request for it.
- **It is somebody else's program**, such as a database. It needs a copy of ours first. Ask Platform for it, with who would use it and how often.
- **You did nothing of all this.** Then tell Security now. Somebody else may have tried it.

## No exception

There is none, for nobody. What works in its place: the shared build signs every image from `main` in about five minutes.
