---
kind: do
says: You take away or rename a database, a topic or files.
owner: platform
look-again: 2027-06-25
needs: [create, stores, yes-page]
---

# Something would be lost

**You read:** what would be lost, how much of it there is, and since when. Exit code 6.

**It means:** a new name for a database is a new, empty database. The old one would go. Pave stops, because that is almost never what somebody wants.

**What to do now**

- **You only wanted another name?** Put the old one back. The name is seen by your own program only.
- **You want to move the data?** Add the new one beside the old one. Write to both, copy what is old, read from the new one, and only then take the old one out.
- **It really can go?** Say so in the pull request. An approver sees the same list and agrees.

In production a copy stays for as long as `keep` said, so there is a way back. Development and staging have none.
