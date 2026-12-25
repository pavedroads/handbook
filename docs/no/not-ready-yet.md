---
kind: do
says: Pave has accepted what you asked for, and is still working.
owner: platform
look-again: 2027-06-25
needs: [pave, more-alarms]
---

# Not ready yet

**You read:** "Accepted 1 min 20 s ago, not ready. Waiting for: the database. Usually takes: 3 minutes." Exit code 10.

**It means:** all is well. "Accepted" says that your ask is valid, allowed and written down. "Ready" says that the thing runs, is healthy and can be used. Pave never mixes the two.

**What to do now**

- Wait here: add `--wait`, and the command comes back when it is ready.
- Do something else. The number that begins with `R-` finds it again.
- It takes much longer than "usually"? Then tell Platform, with the number that begins with `R-`. A step that hangs calls nobody by itself. [Ask Platform](https://github.com/pavedroads/team-platform/blob/main/ask-us.md).

**In a script:** 10 is no error. Ask again after some seconds, and stop after a time that you choose.
