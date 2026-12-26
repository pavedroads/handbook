---
kind: do
says: Who asked, who agreed and why stays, and nobody can change it. What that means for you.
owner: security
look-again: 2027-03-25
needs: [pave]
---

# SEC-08: every decision kept, and never edited

<!-- facts: security-guardrails/rules/sec-08.yaml -->

## Why

Six months later somebody asks why this database exists, or who opened that door. An auditor asks it every year. The answer must not depend on somebody's memory, or on somebody's good will.

Every ask gets a run record with a number. Nobody can change an entry, also not Platform. A copy lies outside the cluster and takes additions only.

## When it says no

You meet this rule rarely. It says no when somebody tries to change or delete an entry.

- **You wrote something wrong into a reason?** You can't take it out. Add a note: ask again, and name the old number.
- **There is a name of a customer in a reason?** Tell Security now. They have a way for this, with two people and a record of its own.

## What to write as a reason

One sentence that somebody understands in a year: "Refunds up to 120 days, asked for by the clinics". Not "as discussed".

[`pave why`](https://pavedroads.github.io/handbook/look-up/commands/#pave-why) shows the records of a thing.
