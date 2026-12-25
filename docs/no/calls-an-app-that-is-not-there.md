---
kind: do
says: In production the app you call is missing, or its door is closed.
owner: platform
look-again: 2027-06-25
needs: [release]
---

# It calls an app that is not there

**You read:** which app is missing in production. Exit code 6.

**It means:** in staging everything was there. In production the other app does not run yet, or it runs in a version that has not opened its door to you. Your customers would have met the error first.

**What to do now**

1. Ask the other team when it goes live. The called app goes first.
2. Ask again after that. Your version keeps its healthy minutes.

Can't you wait? Then put a version live that does not call it yet.
