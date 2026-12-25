---
kind: do
says: A job has no good end by its time, such as the payout file for the bank. It failed, it hangs, or it never started.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: a job did not end well

**It says:** "payouts/payout-file has no good end since 02:30. It should have ended by 03:15."

## Do this first

1. See what became of it:

    <!-- try: run, as chloe-dubois -->
    ```console
    $ pave app status payouts
    $ pave app logs payouts --component payout-file --since 1d
    ```

2. **It failed or never started:** start it again. It uses the same key as the missed run, so nothing is sent twice.

    <!-- try: run, as chloe-dubois -->
    ```console
    $ pave app start payouts/payout-file --reason "The run of 02:30 failed"
    ```

3. **It hangs:** look at whom it calls last. Is the bank down? Then wait, and start it again later.
4. **It fails a second time:** stop there, and write into the issue what you saw. The team goes on in the morning. There is no way yet to wake an approver at night.

## A payout file that did not leave

A payout file sends money to a bank, so read the runbook of its team before you start the job again. Two people agree to an extra run. A run that failed or was missed takes one.
