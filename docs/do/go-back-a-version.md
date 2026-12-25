---
kind: do
says: One person, no approval, less than five minutes.
owner: platform
look-again: 2027-03-25
needs: [rollback]
---

# Go back a version

A version does worse than the one before? Go back first, and think afterwards. You need no approval. You may do it when you are an engineer or an approver of the team, or when you are on call.

1. Go back, and say why:

    <!-- try: run -->
    ```console
    $ pave release rollback refunds --reason INC-209
    ```

2. Touch your key when you are asked. For production Pave asks each time, after your command, and then the command goes on by itself.
3. Watch until it is done:

    <!-- try: run -->
    ```console
    $ pave app status refunds
    ```

All calls move first, and Git follows. So it does not need GitHub. On 25 December 2026 it did not work while GitHub was silent, because Pave waited for an answer. That is mended. In a second silence the plan for going back came at once, but [nobody has really gone back in one](../understand/when-something-is-down.md#what-we-have-seen).

## What goes back, and what does not

| Goes back | Stays |
|---|---|
| the program, its calls, settings, secrets and schedule | the database, with everything in it |
| | doors, copies, sizes and the owner |

A database only moves forward. That is why each version has to work with the tables of the next one.

Software goes back in minutes. Money does not. It is put right with a new entry.

## If it does not work

- **Older than the last two healthy versions:** then it is a normal release, with a yes. See [Too old to go back to](../no/too-old-to-go-back-to.md).
- **The version is blocked:** Security stopped that image. Take the one before it, or mend forward.
- **Pave does not answer:** [go back by hand](go-back-by-hand.md).

## You want the same version live again

Nothing was wrong with it after all? A number is used only once, so Pave does not give the same version to your customers a second time. Merge the next change, also a small one. Its build stands on top of the version that went back, and gets a new number. Building `main` again does not help: it makes no new version.

## The next morning

The team reads the run record. It has every step, so nobody has to ask you what happened. The number of the bad version is not used again.
