---
kind: do
says: Your sign-in has ended, or production asks for your second factor once more.
owner: security
look-again: 2027-06-25
needs: [command]
---

# Sign in again

**You read:** "Sign in again." Exit code 4.

**It means one of three things**

- Your day is over. A sign-in lasts one working day.
- You want to go back, stop or start something in production. For that we ask for your second factor again, when the last time is older than five minutes. A stolen laptop should not be able to do it.
- Your line in the team file has changed, so old sign-ins ended.

**What to do now**

Run `pave login`, and then the same command again. Nothing was done twice.

**It does not let you in?** Ask your lead whether your line is still in the team file.
