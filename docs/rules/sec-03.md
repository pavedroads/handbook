---
kind: do
says: Somebody else reads every change, then an approver says yes. Who can help you now.
owner: security
look-again: 2027-03-25
needs: [signatures, locks, yes-page, release, rollback, stop]
---

# SEC-03: two people behind every change

<!-- facts: security-guardrails/rules/sec-03.yaml -->

## Why

A mistake of one person, or the stolen laptop of one person, must not reach production. Somebody who did not write the change sees what its writer can't see any more.

## When it says no

You read: "No. Nobody else has read it yet. Yuki can."

- Ask one of the people that the answer names. [Nobody else has read it yet](../no/nobody-else-read-it.md) has the steps.
- "You are an engineer": an approver puts a version live. `pave release promote` asks them.
- A line needs Security: it lets somebody from outside in, lowers a guard, or leaves the path. One person from Security is asked by itself.

## No exception

There is none. What works in its place:

- your buddy team, when nobody of your team is there
- [going back a version](../do/go-back-a-version.md) or [stopping something](../do/stop-something.md), which takes one person at any hour

## While there is one real person

Today one real person owns this organisation, and the fifteen others are invented. So nothing waits for a second real person, and each change carries the note "no second person". That ends for good when the second one joins. The rule itself is played between the invented people, and each such yes says "rehearsal".
