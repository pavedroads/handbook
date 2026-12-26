---
kind: do
says: What you may do alone, what to do first, and what waits until the morning.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms, rollback, stop, logs, look-inside]
---

# You are on call

For one week you are the first who is called, for every app of ours. You don't have to know them all. [The rota](https://github.com/pavedroads/org/blob/main/rota.yaml) says who has which week.

## When it rings

1. Open the issue. It says what fails, since when, and what the last release was. It links to the page of that alarm and to the runbook of the app.
2. Answer in the issue: "I am looking at it". It names the second one too, and they see that somebody has it.
3. Was there a release in the last days? [Go back a version](go-back-a-version.md). Do this before you look for the cause.
4. If that does not help, open the runbook of the app: `docs/` in its repository.
5. When it is calm again, write two sentences into the issue, and go back to bed. The team reads it in the morning.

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

It needs a yes from an approver of the team. There is no way yet to wake one at night: an alarm names you and the second one, and nobody else. So pause what does harm, write into the issue what you saw, and the team goes on in the morning.

## You are the second one

The first one has not answered for ten minutes? Then whoever sees the issue calls you. No program does it.

You see the issue and the page of the alarm. But only the first one may read the lines of every app, pause it or go back a version. For the app of another team you can't do any of that yet. So try the first one once more, or call an engineer of that team: they may do all three.

## Before your week

- Swap a week with a colleague if it does not fit. One of you changes the names in the rota with a pull request, and the other agrees.
- An alarm is an issue on GitHub. Nothing else tells you of it, and no phone rings by itself. Today everybody on call is invented and has no account there, so GitHub writes to nobody. You have one? Then check that your phone shows what GitHub sends you, also at night.
- Go back a version of your practice app once, so that your hands know the way.

[When it rings](../alarms/index.md) lists every alarm.
