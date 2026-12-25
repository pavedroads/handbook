---
kind: learn
says: Find out what is wrong, mend it, and let the practice app go.
owner: platform
look-again: 2027-03-25
needs: [create, logs, portal, retire]
---

# 5. Mend it, and let it go

## Find the cause

<!-- try: run -->
```console
$ pave app logs practice-owen
```

You see the lines of your app, newest last. Names and account numbers would be hidden, also from you. There is no error. The app says `ready` again and again, every few minutes: it starts, and then something stops it.

That is the hint. The program itself runs, so who stops it? The platform does. It asks `/health`, your app answers "I am ill", and after three minutes the platform starts it again.

Two more places to look:

<!-- try: run -->
```console
$ pave app open practice-owen
$ pave release list practice-owen
```

The first one leads to the app's page, with its calls, its errors and its speed. The second one lists the versions, and says what became of each.

## Mend it

You know what you did, so take it back:

<!-- try: run in the app -->
```console
$ git switch main
$ git pull
$ git switch -c mend-it
$ git revert --no-edit HEAD
$ git push -u origin mend-it
```

Open the pull request, merge it, and watch `pave app status practice-owen --wait` until development and staging are healthy again. Going forward is one way to mend something. In production you would first [go back a version](../do/go-back-a-version.md), because that takes less than five minutes, and think afterwards.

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
