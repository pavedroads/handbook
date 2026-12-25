---
kind: do
says: The oldest message of a worker waits longer than its goal.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: a message waits

**It says:** "The oldest message for refunds/sender waits for 9 minutes. The goal is 5."

No money is lost. The messages are kept, and each is done once.

## Do this first

1. Does the worker run? `pave app status` with the name of the app.
2. It runs, and messages wait: look what it says about the oldest one.

    <!-- try: run -->
    ```console
    $ pave app logs refunds --env production
    ```

3. **A partner does not answer?** Then waiting is right. The worker tries again by itself. Nothing else to do but to watch.
4. **One message fails again and again?** After five tries it is put aside, and stands on the team's morning list. The others go on.
5. **It began with a release?** [Go back a version](../do/go-back-a-version.md).

## Never

Never delete a message to make the alarm stop. Somebody waits for that refund.
