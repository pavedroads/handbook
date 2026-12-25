---
kind: do
says: main of org or guardrails holds a change that nobody agreed to.
owner: security
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: a commit came past us

**In public it says** only that Security should look at a repository.

**It means:** the files in `org` say who may do what, and those in `guardrails` what nobody may. Every change of them needs a yes on our own page. This one came another way.

## Do this first, as Security

1. The change counts for nothing yet. Programs go on with the last commit that was agreed to. So there is time to think.
2. Open the commit. Who sent it, and when? Ask that person, by voice.
3. **It was one of us, [in an emergency](https://github.com/pavedroads/org/blob/main/docs/an-owner-in-an-emergency.md):** say yes to it on the page, or take it back with a pull request.
4. **Nobody knows it:** an account is in wrong hands. Put that person out everywhere, take the commit back, and read GitHub's own log for the last day.
5. See whether the rule on `main` is still there. Without it nobody could have pushed. `org/settings` puts it back within the hour, and somebody should know who took it away.
