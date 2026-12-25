---
kind: do
says: Pave, GitHub or the platform cluster is silent, and an app has to go back.
owner: platform
look-again: 2027-03-25
needs: [by-hand]
---

# Go back by hand, while Pave is silent

The apps run without us. Only changes wait. So first ask yourself whether anything has to change now.

If one app does worse than before, one person who is on call can bring back a healthy version, or stop the app, with the emergency key. The key does nothing else.

1. Open the door of the production cluster for this, `by-hand`, through your connection to the machine. Whether it is there yet, and at which address, stands in Platform's [first five minutes](https://github.com/pavedroads/team-platform/blob/main/org/first-five-minutes.md#pave-is-silent).
2. Choose the app. The page offers only versions that ran healthy, and "stop".
3. Touch your key. Each use calls Security. That is on purpose, and no mark for you.
4. Look at the app itself. Our figures may be missing now.

Production still checks the permit of that version. The platform then leaves this app alone until Git names the same version, or it would bring the bad one back.

## When Pave is back

Pave writes into Git what runs, and gives your step a run record. If it does not within an hour, tell Platform.

## If a new version has to go out while Pave is down

That is rare. It takes two people together, one from Security and one from Platform, at the console of the approval machine. This is not there yet. Until then a new version waits for Pave.

## If something has to be merged, and nobody can say yes

In the five apps and in `platform-deployments` GitHub merges only what our own page let in. That holds for the owners of the organisation too. What an owner can still do when that page is broken stands in [this page of `org`](https://github.com/pavedroads/org/blob/main/docs/an-owner-in-an-emergency.md).

## If nobody of Platform answers

One real person holds every door today. What somebody else can do then, and what they can't, stands in [Without the owner](https://github.com/pavedroads/team-platform/blob/main/org/without-the-owner.md).
