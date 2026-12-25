---
kind: do
says: Going back without a yes works for the last two healthy versions only.
owner: platform
look-again: 2027-06-25
needs: [rollback, stop]
---

# Too old to go back to

**You read:** that this version is not one of the last two healthy ones, or that it is blocked. Exit code 6.

**It means:** an older version knows nothing of what changed in the database since then. That can do more harm than the mistake you want to end.

**What to do now**

- Take one of the two that the answer names.
- Both are bad? Pause the app, and mend it forward. An approver can put a small fix live within the hour.
- You really need the older one? Bring its code back in a pull request. It goes out as a new version, with a reader and a yes.
