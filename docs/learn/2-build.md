---
kind: learn
says: Build an app of your own in ten minutes. It is for practice, and nothing real can reach it.
owner: platform
look-again: 2027-03-25
needs: [command, create]
---

# 2. Build your practice app

You make an app that belongs to you alone. Its name begins with `practice-`, and that word is a fence: a practice app and a real app can't call each other, nobody outside can open it, and no yes for it counts anywhere else.

In all commands of this morning put your own first name in place of `owen`.

## See first what would happen

<!-- try: run, and answer --purpose "To learn how things work here" --tier low --data internal -->
```console
$ pave app create practice-owen --type api --plan
```

`--plan` shows everything and makes nothing. You see a repository, an owner, a pipeline, three environments and what it costs a month. Every command that changes something knows `--plan`. Use it whenever you are not sure.

## Now make it

<!-- try: run, and answer --purpose "To learn how things work here" --tier low --data internal -->
```console
$ pave app create practice-owen --type api
```

Pave asks three questions. For practice, answer like this:

- What is it for? *To learn how things work here*
- How much does it matter? *low*
- What data does it hold? *internal*

Then you get a number that begins with `R-`. That is the run record. It says who asked for what, and what came out, and it stays.

## Wait, or don't

<!-- try: run -->
```console
$ pave app status practice-owen --wait
```

The command comes back when the app runs. That should take less than ten minutes. "Accepted" is not "ready": Pave says ready only when the app answers.

## Look at it

<!-- try: run -->
```console
$ pave app open practice-owen
```

Your browser shows the app in development, at `http://practice-owen.development.pavedroads.localhost:7080`.

## What you did not have to do

You asked nobody for a repository. You set no rights, copied no pipeline, wrote no file for Kubernetes and handled no password. All of that came with the app, and so did its page with logs and figures.

[Next: change it](3-change.md){ .next }
