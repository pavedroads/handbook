---
kind: do
says: What you may do alone, what to do first, and what waits until the morning.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms, rollback, stop, logs, look-inside]
---

# You are on call

For one week you are the first who is called, for every app of ours. You don't have to know them all.

## When it rings

1. Open the issue. It says what fails, since when, and what the last release was. It links to the page of that alarm and to the runbook of the app.
2. Answer in the issue: "I am looking at it". It names the second call too, and they see that somebody has it.
3. Was there a release in the last days? [Go back a version](go-back-a-version.md). Do this before you look for the cause.
4. If that does not help, open the runbook of the app: `docs/` in its repository.
5. When it is calm again, write two sentences into the issue, and go back to bed. The team reads it in the morning.

"Somebody may look into refunds in production" is no alarm. A second person agreed to it, and `pave why` with the number in the issue says who looks, and why. Can nobody tell you what it is for? Then call that person.

## What you may do alone, for any app

- go back to one of its last two healthy versions
- pause an app or a job
- start a run that failed or was missed
- read its lines, with names hidden

## What nobody does alone, also at night

- put a version live that nobody else has read
- look inside production without a second person
- change a customer's data by hand

## When only a new version can help

It needs a yes from an approver of the team. There is no way yet to wake one at night: an alarm names you and the second call, and nobody else. So pause what does harm, write into the issue what you saw, and the team goes on in the morning.

## Before your week

- Swap a week with a colleague if it does not fit. One asks, the other agrees.
- Check that your phone shows what GitHub sends you, also at night. It is the only way in which an alarm reaches you.
- Go back a version of your practice app once, so that your hands know the way.

[When it rings](../alarms/index.md) lists every alarm.
