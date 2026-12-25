---
kind: do
says: One address sent more than 240 calls in one minute, so the door asks it to slow down.
owner: platform
look-again: 2027-06-25
needs: [flood]
---

# Too many calls

**You read:** 429 from a public page of one of our apps.

**It means:** more than 240 calls came from your address to this one app within a minute. The door lets you wait, so that everybody else goes on. The app itself has not seen those calls. Our other apps still answer you.

**What to do now**

- Wait a minute. Then it lets you in again by itself.
- A program of yours called? Let it ask less often, and let it wait longer after each 429.
- You want to measure how much an app can carry? Do that from inside the cluster, in staging, and not through the public door.

**It hits people, and nobody called that much?** Many of them may share one address, such as an office. Tell Platform in an [issue](https://github.com/pavedroads/handbook/issues/new?template=wrong.yml), with the time and the page.
