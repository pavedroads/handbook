---
kind: understand
says: "Somebody else reads each change, then an approver puts it live. The yes is given on our own page, and not on GitHub."
owner: security
look-again: 2027-06-24
needs: [yes-page, rollback, stop]
---

# Two people, and the yes on a page of our own

## What we do

Somebody else in the team or its buddy team reads each change. Then any approver of the team may put it live, also the one who wrote it or read it. Going back or stopping something takes one person.

Every yes is given on the page of `pave-approval`, with a second factor. "Approve" on GitHub is only a comment.

## Why

Two people help against a mistake, and against one stolen laptop. [Two people are enough](../understand/two-people.md) has the whole reason.

The yes is not on GitHub, because an agent on a laptop can press a button there. It can't touch a security key. GitHub also takes no yes from whoever opened the pull request, and it does not know who is away and who the buddy team is.

## What else we looked at

- **Three people.** They slow every day down, and the third one soon stops looking. A firm that needs it writes `people: 3` in SEC-03, and nothing else changes.
- **GitHub's own approvals.** For the reasons above.
- **GitHub's environments, with people who have to agree.** They know no buddy team, and show no values of ours.
- **A yes in the chat.** The chat would become the key to production.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When an auditor asks for more, or when a wrong change got past two people.
