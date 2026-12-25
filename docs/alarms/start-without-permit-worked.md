---
kind: do
says: The last lock of production is open. Close it before anything else.
owner: security
look-again: 2027-03-25
needs: [alarms, more-alarms, signatures]
---

# Alarm: a start without a permit worked

**In public it says** only that Security should look at the last check.

**It means:** every hour we try to start an image without a permit in production, and to add a container to a running program. Both have to be refused. One of them was not.

## Do this first

1. This calls Security and Platform together. If you are neither, wake both, and stop here.
2. Stop all releases. Nothing new goes to production while its last lock is open.
3. See whether the check runs: three copies, and its own rules. Did somebody change them? Compare them with the signed package that was agreed last.
4. Look at what started since the last good test. Each image has to have a permit. One without: pause that app, and keep everything for the search.

## It is over when

Two tests in a row were refused as they should be, and somebody knows why the one before was not.
