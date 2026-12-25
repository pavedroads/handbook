---
kind: understand
says: Somebody else reads every change, then an approver puts it live. Why two, why not three, and why not on GitHub.
owner: security
look-again: 2027-03-25
needs: [locks, yes-page, rollback]
---

# Two people are enough

**The rule:** somebody else in the team or its buddy team reads the change. Then any approver of the team may put it live, also the one who wrote it or read it.

| What you want | How many people | Who |
|---|---|---|
| Go back a version, or stop something | one, at once | you, when you work on it or are on call |
| Bring in a change | two | whoever wrote it, and somebody else who writes code |
| Put it live | the same two | one of them is an approver |
| Let somebody from outside in, or lower a guard | two | one of them is from Security |

## Why two

A mistake looks right to the person who made it. And somebody who has stolen one laptop must not have the whole firm. A second person helps against both.

## Why not three

Three sounds safer. But every day somebody has to find that third person, and after some weeks they say yes without looking. Two who look are worth more than three who don't.

What stands in for the third: every yes needs a second factor, a new version gets 10% of the calls first, and it goes back by itself. And whoever reads "you put this live" and did not do it, [can stop it alone](../do/that-was-not-me.md).

A firm that has to be stricter changes one line in [SEC-03](../rules/sec-03.md): `people: 3`.

## Why going back needs only one

At three in the morning a wrong step back costs less than ten more minutes. And going back can't bring anything new in: both versions had their two people already.

## Why not "Approve" on GitHub

- A program on your laptop can press that button for you. It can't touch your security key.
- GitHub does not take a yes from whoever opened the pull request, also when they only opened it for somebody else.
- GitHub knows who may write. It does not know who is an approver, who is away, and who the buddy team is.

So GitHub is for reading and for remarks, and [our own page](../do/say-yes.md) is for the yes.

## Why an agent never counts

An agent reads text, and text can trick it. If a line in a change could talk its reader into a yes, the second person would be gone. See [How far an agent may go](agents.md).

## While there is one real person

Today one real person owns this organisation. Waiting for a second one would mean that nothing ever moves. So each change carries the note "no second person". It ends for good on the day a second real person joins, and nobody can switch it on again.
