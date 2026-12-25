---
kind: do
says: main of org, security-guardrails or platform-deployments holds a change that nobody agreed to.
owner: security
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: a commit came past us

**In public it says** only that Security should look at a repository.

**It means:** the files in `org` say who may do what, those in `security-guardrails` what nobody may, and those in `platform-deployments` what runs. Every change of them needs a yes on our own page. This one came another way.

**It can't ring yet.** It begins with the first key of a real person at that page, and nobody has one so far. Until then whatever stands on `main` counts, and no issue tells you.

## Do this first, as Security

1. In `org` and `security-guardrails` the change counts for nothing yet. Programs go on with the last commit that was agreed to. So there is time to think. **In `platform-deployments` it runs already:** stop the app with `pave app pause`, take the commit back with a pull request, and ask afterwards.
2. Open the commit. Who sent it, and when? Ask that person, by voice.
3. **It was one of us, [in an emergency](https://github.com/pavedroads/org/blob/main/docs/an-owner-in-an-emergency.md):** say yes to it on the page, or take it back with a pull request.
4. **Nobody knows it:** an account is in wrong hands. Put that person out everywhere, take the commit back, and read GitHub's own log for the last day.
5. See whether the rule on `main` is still there. Without it nobody could have pushed. `org/settings` puts it back within the hour, and somebody should know who took it away.
