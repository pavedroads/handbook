---
kind: do
says: A version needs 30 healthy minutes in staging before production.
owner: platform
look-again: 2027-06-25
needs: [release, rollback, logs]
---

# Not healthy for long enough

**You read:** how many healthy minutes this version has, and how many are missing. Exit code 6.

**It means:** many mistakes show only after some minutes: memory that is never given back, a connection that stays open. Thirty minutes cost less than one night.

**What to do now**

- Healthy, and only too young? Wait. The answer says until when.
- Not healthy? Look why: `pave app status`, then `pave app logs` with `--env staging`.
- Somebody merged a new change a minute ago? Then the clock began again, because that is another version.

**It is urgent, because customers can't pay?** Do not wait for a new version. [Go back a version](../do/go-back-a-version.md) takes less than five minutes.
