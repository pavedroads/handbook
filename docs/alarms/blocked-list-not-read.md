---
kind: do
says: A cluster can't read the list of blocked images, or a line is gone from it. What was blocked stays blocked.
owner: security
look-again: 2027-03-25
needs: [blocks, alarms]
---

# Alarm: the list of blocked images can't be read

**It says:** that `security-guardrails/blocked.yaml` does not arrive, that it has a line which nobody can read, or that a line is gone.

**It means:** each image that was blocked stays blocked. A new block does not count in that cluster yet. So this is urgent only when somebody is blocking an image just now.

## Do this first

1. **It does not arrive:** is GitHub down? Look at its [status page](https://www.githubstatus.com/), and wait. The cluster asks again every minute.
2. **A line that nobody can read:** mend it in [`blocked.yaml`](https://github.com/pavedroads/security-guardrails/blob/main/blocked.yaml), by pull request. One broken line, and the whole list counts as unread.
3. **A line is gone:** find out who took it out, and why. The history of the file says so.
    - It was meant: somebody from Platform takes the block back by hand, on the machine of the clusters. `blocked/lift` in `platform-clusters` does that, and it refuses while the line still stands on `main`.
    - Nobody knows of it: put the line back, and call Security. Somebody may want that image to run again.

## Good to know

No program can take a block back, not even the one that brings the list. An empty list blocks nothing new, and frees nothing.
