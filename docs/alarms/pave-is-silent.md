---
kind: do
says: Pave has not worked for some minutes. Apps run, and only changes wait.
owner: platform
look-again: 2027-03-25
needs: [alarms, by-hand]
---

# Alarm: Pave is silent

**It says:** "Pave does not say that it is alive: it answers 503." Or: "Pave does not answer." Or it names what stands still: "A part of Pave stands still: papers."

## Do this first

1. Take a breath. Every app runs without Pave.
2. Is a release on its way? A program of its own takes its steps, and goes on while the rest of Pave is away. It is called `releases` in the list of step 3. If that one is silent too, the shares of the calls stay where they are. If the new version then does worse, [go back by hand](../do/go-back-by-hand.md).
3. Look at what is silent. Pave tells the last good moment of each part: `http://api.pavedroads.localhost:7080/v1/heartbeat`. Two more of the names need a word:
    - `papers` are the orders that end a sign-in. **Somebody who was put out may still be in, so tell Security at once.**
    - `outside` is the copy of our run records. They are still written, and the copy waits.
4. Call Platform, in working hours or at once when somebody waits for a fix.

## What waits, and what does not

| Waits | Goes on |
|---|---|
| new apps, new releases, yeses that Pave asks for | every app, and a release that is on its way |
| the hourly checks. GitHub's own timer should start them too, but it comes hours late or not at all | going back and stopping by hand |

## Afterwards

Pave carries on with every step it had written down, and does nothing twice.
