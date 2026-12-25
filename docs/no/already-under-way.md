---
kind: do
says: The same ask is open, or something else has to end first.
owner: platform
look-again: 2027-06-25
needs: [pave, release, rollback]
---

# Somebody asked for this already

**You read:** a number such as `R-1042`, and that it goes on. Exit code 3, or 10 when it is your own ask.

**It means one of two things**

- **You asked for the same thing twice.** That does no harm. Pave does it once, and shows you the first number again.
- **A release of this app is on its way.** The next one waits until this one has ended. Otherwise nobody could say which of the two made things worse.

**What to do now**

- See how far it is: `pave release status` with the name of the app.
- It is urgent, and the running release is bad? [Go back a version](../do/go-back-a-version.md) first. That ends it.
