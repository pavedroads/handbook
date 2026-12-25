---
kind: do
says: Nothing answers any more. This is the loudest alarm there is.
owner: platform
look-again: 2027-03-25
needs: [alarms]
---

# Alarm: no copy is ready

**It says:** "No copy of refunds is ready since 02:36."

Customers get an error now.

## Do this first

1. [Go back a version](../do/go-back-a-version.md), if there was a release since it last worked.
2. No release? Look why the copies do not start:

    <!-- try: run -->
    ```console
    $ pave app status refunds
    $ pave app logs refunds --env production
    ```

3. "refused by the last check" in the status: the image has no permit, or Security blocked it. Go back to a version that is not blocked, and tell Security. A refusal alone calls nobody.

## If other apps have the same alarm

Then it is not this app. Look at [No figures arrive](no-figures.md) and at the cluster, and call Platform.

## It is over when

At least one copy is ready, and calls are answered.
