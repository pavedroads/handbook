---
kind: learn
says: Find out what is wrong, mend it, and let the practice app go.
owner: platform
look-again: 2027-03-25
needs: [command, create]
---

# 5. Mend it, and let it go

## Find the cause

<!-- try: run -->
```console
$ pave app logs practice-owen
```

You see the lines of your app, newest last. Names and account numbers would be hidden, also from you. Look for the first line that says something about `health`.

Two more places to look:

<!-- try: run -->
```console
$ pave app open practice-owen
$ pave release list practice-owen
```

The first one leads to the app's page, with its calls, its errors and its speed. The second one lists the versions, and says what became of each.

## Mend it

You know what you did, so take it back:

<!-- try: shown, because it needs the repository that you just made -->
```console
$ git revert HEAD
$ git push
```

Merge that, and watch `pave app status practice-owen --wait` until development and staging are healthy again. Going forward is one way to mend something. In production you would first [go back a version](../do/go-back-a-version.md), because that takes less than five minutes, and think afterwards.

## Let it go

<!-- try: run -->
```console
$ pave app retire practice-owen
```

Pave says what would be lost, and for a practice app it asks nobody else. Then nothing of it runs any more. The repository stays closed on GitHub, so you can still read it. If you forget this step, Pave takes away a practice app that nobody used for seven days.

## What you know now

- You can make an app, change it, look into it and end it, and you asked nobody.
- `--plan` shows what would happen. `pave app check` says early what would be refused later.
- "Accepted" is not "ready".
- A no comes with the line, the reason and the next step.

Now it is time for lunch. In the afternoon you change something real.

[Next: your first change](6-your-first-change.md){ .next }
