---
kind: do
says: Pave has not worked for some minutes. Apps run, and only changes wait.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: Pave is silent

**It says:** "Pave has not asked GitHub since 02:36", or another part of its work.

## Do this first

1. Take a breath. Every app runs without Pave.
2. Is a release on its way? The shares of the calls stay where they are. If the new version does worse, [go back by hand](../do/go-back-by-hand.md).
3. Look at what is silent. Pave tells the last good moment of each part: `http://api.pavedroads.localhost:7080/v1/heartbeat`.
4. Call Platform, in working hours or at once when somebody waits for a fix.

## What waits, and what does not

| Waits | Goes on |
|---|---|
| new apps, releases, yeses that Pave asks for | every app |
| the hourly checks, which GitHub's own timer starts later | going back and stopping by hand |

## Afterwards

Pave carries on with every step it had written down, and does nothing twice.
