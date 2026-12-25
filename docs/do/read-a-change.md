---
kind: do
says: How to read a change, give your yes, or ask for something else.
owner: platform
look-again: 2027-06-25
needs: [test-copy, yes-page]
---

# Read somebody else's change

You may read a change when you are an engineer or an approver of its team, or of its buddy team. In Platform and Security everybody with the role of that team may.

1. Open the pull request on GitHub. Read its text first: what changes, for whom, why?
2. Open the test copy, and try the change as a customer would.
3. Read the difference. [Learn to read a change](../learn/read-along.md) says what to look at.
4. Write your remarks on GitHub.
5. Your yes: follow the link of the check `approval`. The page shows the change, and what is new since your last yes. Touch your key.

## What the buttons on GitHub do here

| You press | What it does |
|---|---|
| "Approve" | Nothing but a comment. An agent on a laptop could press it, so it can't count |
| "Request changes" | It holds the merge until you or the writer take it back. It never holds up going back a version |
| "Comment" | A comment |

## If it does not work

- **"No. You wrote it":** you sent one of the commits. Somebody else has to read it. If two people mend each other's lines, both say yes to the last version, and that is enough.
- **Your yes is gone:** somebody sent a new commit after it. A yes is for the last version. The page shows you only what is new.
- **A line opens a door or lowers a guard:** Security reads that line. You read the rest.

A change waits for a reader for half a working day at most. If you can't read it today, say so.
