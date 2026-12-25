---
kind: do
says: The approval machine, or its look from outside, stands still. No other alarm opens until it runs.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: nobody looks from outside

**It says:** "Nobody looks from outside: the approval machine, or its look, stands still."

All our alarms come from one machine. It leaves a sign on GitHub every ten minutes. A small program there looks at the sign once an hour, and calls you when it is older than half an hour. So other things may be broken too, and nobody told you.

## Do this first

1. Open the page for a yes. It opens? Then only the look stands still.
2. It does not open? Then the machine is off. The clusters may stand on the same computer: does [the portal](http://portal.pavedroads.localhost:7080) open?
3. Call Platform, at any hour. On the approval machine, `systemctl list-timers pave-outside.timer` says when it looked last, and `journalctl -u pave-outside` says why it stopped.

## What waits, and what does not

| Waits | Goes on |
|---|---|
| every yes, so every release to production | every app |
| every other alarm | stopping and going back by hand |

## Afterwards

The issue closes by itself when somebody looks again. Then look at the other alarms: what broke meanwhile rings now.
