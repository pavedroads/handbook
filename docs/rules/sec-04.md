---
kind: do
says: A serious flaw with a fix has 14 days. How to bring in the fix, and how to ask for more time.
owner: security
look-again: 2027-03-25
needs: [porthos, release, partners, agents, model, dependabot, messages]
---

# SEC-04: no serious flaw past its limit

<!-- facts: security-guardrails/rules/sec-04.yaml -->

## Why

Most break-ins use a flaw that has had a fix for weeks. So we do not run on such a flaw.

| The flaw | Days from the day a fix exists |
|---|---|
| serious | 14 |
| serious, and attackers use it already | 0 |

A flaw without a fix does not stop you. Porthos, our scanner, looks every day whether there is one by now.

## When it says no

You read: "Rule SEC-04: a serious flaw has had a fix for 16 days. The limit is 14. Fix: merge pull request 41, it is ready."

1. **Open the pull request that the answer names.** Dependabot or our agent `upkeep` has prepared it. Read it, let the tests run, merge it.
2. The new version comes to staging by itself. Porthos looks at it, and then you can promote.
3. **The tests are red with the new version?** Mend your code in the same pull request. Somebody else reads it.
4. **It can't be done in time?** [Ask for more time](../do/ask-for-more-time.md): `pave exception request SEC-04`. It is for one app and one flaw, for 30 days at most.

## What runs already

It keeps running. The rule stops new versions. The flaw stands with its last day on the page of [your team](http://portal.pavedroads.localhost:7080/teams) until it is mended, and nobody is called for it. If attackers use it, Security can stop an image at once.

## A task, not a mark

You did not write this flaw. It came with a package. The rule counts days, never people.
