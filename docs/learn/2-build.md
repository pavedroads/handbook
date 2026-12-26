---
kind: learn
says: Build an app of your own in ten minutes. It is for practice, so nothing you do there hurts anybody.
owner: platform
look-again: 2027-03-25
needs: [create, portal]
---

# 2. Build your practice app

You make an app that belongs to you alone. Its name begins with `practice-`, and that word is a fence. Inside it you change everything alone. To get out you need somebody else's yes: for production, for a door to the outside, and for a call to a real partner. A real app lets it in only when its own team writes that down.

In all commands of this morning put your own first name in place of `owen`.

## See first what would happen

<!-- try: run, and answer --purpose "To learn how things work here" --tier low --data internal -->
```console
$ pave app create practice-owen --type api --plan
```

Pave asks three questions. For practice, answer like this:

- What is it for? *To learn how things work here*
- How much does it matter? *low*
- What data does it hold? *internal*

`--plan` shows everything and makes nothing. You see a repository, an owner, the first code, an address, and what it costs a month. Every command that changes something knows `--plan`. Use it whenever you are not sure.

The repository is called `product-api-practice-owen`, and your app stays `practice-owen` in every command. [Why the two differ](https://pavedroads.github.io/handbook/look-up/repositories/#how-they-are-called).

## Now make it

<!-- try: run, and answer --purpose "To learn how things work here" --tier low --data internal -->
```console
$ pave app create practice-owen --type api
```

Pave asks the same three questions, and shows the plan once more. Say yes to it. Then you get a number that begins with `R-`. That is the run record. It says who asked for what, and what came out, and it stays.

## Wait, or don't

<!-- try: run -->
```console
$ pave app status practice-owen --wait
```

The command comes back when the app runs. That should take less than ten minutes. "Accepted" is not "ready": Pave says ready only when the app answers.

## Look at it

<!-- try: run -->
```console
$ pave app open practice-owen --env development
```

Your browser opens the app itself, in development, at `http://practice-owen.development.pavedroads.localhost:7080`. It answers with its name and with your sentence about what it is for:

<!-- try: the app answers at / -->
```json
{"name":"practice-owen","purpose":"To learn how things work here"}
```

That is little, and it is enough for a start. You teach it more on the next page.

## What you did not have to do

You asked nobody for a repository. You set no rights, copied no pipeline, wrote no file for Kubernetes and handled no password. All of that came with the app, and so did its page with logs and figures.

[Next: change it](3-change.md){ .next }
