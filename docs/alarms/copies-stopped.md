---
kind: do
says: A database works, but its copies do not leave any more. Nobody has lost anything yet.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: the copies of a database stopped

**It says:** "payments/payments-db: no change has left for the copies for 15 minutes." Or it says that there is no whole copy, or none of the last 26 hours.

**It means:** the app works, and nothing is lost. But if the disk of this database broke now, everything since its last copy would be gone for good. So mend it today, and not after the weekend.

**It calls:** day and night for an app in production. For the databases of Pave and of the sign-in it waits for working hours, unless the whole store of files is down.

You are not from Platform? [Call Platform](https://github.com/pavedroads/team-platform/blob/main/ask-us.md), and put no new version of this app live until it is over.

## Do this first

1. **One database, or all of them?** All of them: the store of files is down, and [a page does not open](page-does-not-open.md) rings for it too. Start with the store, then this alarm closes by itself. The changes wait inside the databases meanwhile.
2. **Did somebody lose this database, and an empty one stands in its place?** The script `copies/back` in `platform-clusters` says `NEW` for it then. The empty one may not write its copies beside the old ones, and that is why the alarm rings. Let nobody write into it. [The page beside the script](https://github.com/pavedroads/platform-clusters/blob/main/copies/README.md) brings the old one back.
3. **Only this one, and it is the right one?** Read the last lines of the program that sends the copies: `plugin-barman-cloud`, in the same pod. They name the reason.
4. **The changes leave, and only the whole copy is missing?** Make one now, with the script `copies/now` in `platform-clusters`. A small database needs seconds, and nothing stops for it.

## It is over when

A change has left again, or a new whole copy is there. The issue closes by itself and says how long it took.
