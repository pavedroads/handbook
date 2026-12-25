---
kind: do
says: A change of a database no longer reaches the backup, or there is no whole copy of the last day.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: the copies of a database stopped

**It says:** "refunds-db: no change has left for the copies for 15 minutes." Or: "refunds-db: there is no whole copy, or the newest one is older than 26 hours."

Customers notice nothing, and the app goes on. But if the disk broke now, everything since the last copy would be gone.

## Do this first

1. **You are on call, and not from Platform?** Call Platform, for production at any hour. A team can't see the copies, and can't mend them.
2. As Platform, on the machine, in `/srv/clusters`: `copies/back` without a word behind it. It changes nothing, and lists every database with the minute of its newest copy.
3. **None of them has a new one:** the store of files is full or down. [The computer](https://github.com/pavedroads/team-platform/blob/main/org/machine.md) says how to look.
4. **Only one:** what changed for this app since its last good copy? A new version, a new size, a new rule?

## Until it is over

Put no new version of this app live. Don't restart its database either: both can wait, and a lost disk can't be helped.

## The database itself is gone

That is no alarm any more. Go straight to [A database is lost](https://github.com/pavedroads/clusters/blob/main/copies/README.md).
