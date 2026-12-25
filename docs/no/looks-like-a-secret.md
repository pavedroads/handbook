---
kind: do
says: A setting is no place for a password or a key.
owner: security
look-again: 2027-06-25
needs: [secrets]
---

# This looks like a secret

**You read:** that a setting looks like a secret, or that a secret belongs elsewhere. Exit code 3. The answer never repeats the value.

**It means:** `settings` in `app.yaml` can be read by everybody. This repository is public.

**What to do now**

1. **Was the value real?** Then it is public from the moment you pushed it, also if you delete it now. Change it today where it came from. Then tell Security.
2. Take the line out of `settings`.
3. Write only the name below `secrets`, and [set the value](../do/set-a-secret.md) with `pave secret set`.

**It is no secret?** Give the setting another name. Names with KEY, TOKEN or PASSWORD in them are always refused.
