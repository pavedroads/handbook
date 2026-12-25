---
kind: do
says: More calls fail than the goal allows. Go back first, then look for the reason.
owner: platform
look-again: 2027-03-25
needs: [alarms]
---

# Alarm: calls fail

**It says:** "refunds-api: calls fail 40 times faster than its goal allows."

**It rings when** a month's allowed failures would be used up in days: 14.4 times too fast over one hour and five minutes, or 6 times too fast over six hours and 30 minutes. At least ten calls went wrong.

## Do this first

1. Was there a release in the last days? The issue says so. Then [go back a version](../do/go-back-a-version.md) now. You need no approval and no reason beyond "it rings".
2. No release? Look at whom the app calls: `pave app status`, then its page. If a partner or another app is down, this one only shows it.
3. Look at the first lines after the time in the issue:

    <!-- try: run -->
    ```console
    $ pave app logs refunds --env production
    ```

## If that did not help

- Open the runbook in `docs/` of the app.
- Is it getting worse, and money moves wrongly? [Pause it](../do/stop-something.md). An app that stands still does less harm than one that pays twice.
- Only a new version can help? It needs a yes from an approver, and there is no way yet to wake one at night. Pause what does harm, and write into the issue what you saw.

## It is over when

Calls are within the goal again. The issue closes by itself and says how long it took. Write two sentences into it: what was it, and what helped?
