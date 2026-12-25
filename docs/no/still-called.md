---
kind: do
says: An app, a door or a topic can't go while somebody uses it.
owner: platform
look-again: 2027-06-25
needs: [retire, release]
---

# Somebody still calls it

**You read:** "Not yet: payouts still calls it." Exit code 6.

**It means:** if we took it away now, another app would fail.

**What to do now**

1. Talk to each team that the answer names.
2. They take the line out of `calls`, and put that live in production. The caller always goes first.
3. Ask again.

Do they need time? Tell them a day. Nothing is lost while you wait, except what the app costs.
