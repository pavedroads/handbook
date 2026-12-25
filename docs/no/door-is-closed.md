---
kind: do
says: Your app calls another one that has not opened to it.
owner: platform
look-again: 2027-06-25
needs: [create]
---

# The door is closed

**You read:** "payments is not open to payouts." Exit code 3 at your desk, or "blocked" in the logs.

**It means:** a way between two apps opens only when both files agree. Yours says that it calls. Theirs does not say that you may.

**What to do now**

1. Ask the team that owns the other app. The answer names it.
2. They add your app to `openTo`, with the actions you need, and merge that.
3. Run your check again.

The whole way stands in [Call another app](../do/call-another-app.md).

**You did not know that your app calls it?** Then find out first. A package that you use may do it.
