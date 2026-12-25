---
kind: do
says: Each image brings a list of everything that is in it. What to do when the list is missing.
owner: security
look-again: 2027-03-25
needs: [build]
---

# SEC-02: a list of parts for every image

<!-- facts: security-guardrails/rules/sec-02.yaml -->

## Why

When a flaw becomes known in some package, we want to know within minutes which of our apps have that package in them. Without a list we would have to open every image.

## When it says no

You read: "This image has no list of its parts."

- The shared build makes the list by itself. So first look whether the run of `ci.yml` went through to its end, and start it again if not.
- **An image of type `custom`?** Nobody can choose this type yet. The list is empty when your build throws away the files that say what is installed. Leave them in.
- Still missing? It is our turn. Say "This did not work" below, with the link to the run.

You never write this list by hand. A list that a person wrote says what they think is in there.
