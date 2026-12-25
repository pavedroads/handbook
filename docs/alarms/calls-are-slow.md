---
kind: do
says: Calls take longer than the app promises. Usually something behind it is full or slow.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: calls are slow

**It says:** "refunds-api: 5 of 100 calls take longer than 2.6 seconds."

## Do this first

1. Was there a release in the last days? [Go back a version](../do/go-back-a-version.md).
2. Look at the traces of a slow call on the app's page. They show where the time goes: in the program, in the database or in another app.
3. Another app is slow? Its own alarm rings, or will ring soon. Work there.

## Common reasons

| What you see | What it often is |
|---|---|
| time goes into the database | a new question to it without an index, or connections that are never given back |
| all calls slow, processor full | more calls than usual. More copies help, and that is a change with a yes |
| slow after some hours, fast after a start | memory or connections that are never given back |

## It is over when

Calls are within the goal again. The issue closes by itself and says how long it took.
