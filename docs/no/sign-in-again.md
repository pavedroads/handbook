---
kind: do
says: Your sign-in has ended, or production asks for your second factor once more.
owner: security
look-again: 2027-06-25
needs: [pave, rollback, stop]
---

# Sign in again

**You read:** "Your sign-in has ended." Exit code 4.

**It means one of three things**

- Your day is over. A sign-in lasts one working day.
- You want to go back, stop or start something in production. For that Pave asks for your second factor each time, after your command. A stolen laptop should not be able to do it. The command opens the page and then goes on by itself. A script can't show a second factor, so there the command ends. With `--plan` nobody is asked.
- Your line in the team file has changed, so old sign-ins ended.

**What to do now**

Run `pave login`, and then the same command again. Nothing was done twice.

**In a browser:** open the page once more, and it asks you who you are.

**It does not let you in?** Ask your lead whether your line is still in the team file.
