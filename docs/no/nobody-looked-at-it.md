---
kind: do
says: Our scanner has to look at a version before it goes to production, and its word lasts 48 hours.
owner: security
look-again: 2027-06-25
needs: [release, porthos]
---

# Nobody has looked at this version

**You read:** that "ready" is missing or too old. Exit code 6.

**It means:** Porthos, our scanner, looks at each version while it runs in staging, and says "ready" for 48 hours. New flaws become known every day, so an old look is no look.

**What to do now**

- Wait some minutes, and ask for the release once more. Pave has asked Porthos to look again.
- Porthos found something? The answer names the rule and the fix. See [SEC-04](../rules/sec-04.md).
- Porthos does not answer? Then two named people sign in its place, one of them from Security. The answer says who.
