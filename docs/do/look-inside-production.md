---
kind: do
says: Look into a running app for one hour at most, with a second person.
owner: security
look-again: 2027-03-25
needs: [look-inside]
---

# Look inside production

First read the lines and the figures. They answer most questions, and you need nobody:

<!-- try: run -->
```console
$ pave app logs refunds --env production
```

You still have to look inside? Then:

1. Ask, and say why:

    <!-- try: run -->
    ```console
    $ pave access request refunds --reason "INC-209, stuck refunds"
    ```

2. Somebody else says yes: a colleague in your team, or in its buddy team. The command names them. Development and staging need nobody.
3. For 60 minutes at most, or fewer with `--minutes 15`, a small tool of ours runs beside the program. You type one word at a time, and it answers:

    <!-- try: shown, because it is what the tool answers -->
    ```text
    look> health
    /health says 200 after 52 ms
    /ready says 200 after 21 ms
    ```

    The words are `state`, `health`, `memory`, `connections`, `files`, `settings` and `lines`. It is no shell, and it changes nothing. A setting that could be a secret reads `(hidden)`.

4. Each word that the tool answers goes into the run record. One that it does not know goes nowhere, so nothing that you type by mistake is kept.
5. Whoever is on call hears of it within two minutes, at any hour. An issue in the repository of the app says until when. It names nobody, because strangers read our issues too, and it closes by itself.
6. The look ends by itself, also when Pave is down. The word `end` ends it sooner. You closed the window? Ask once more, and you are back in the same look.

## You are on call, and somebody looks inside

The issue gives you the number of a run record. `pave why` with this number says who it is, and why.

- You know what it is for? Then there is nothing to do.
- Nobody can tell you? Then call that person.
- It was not them? Then somebody else has their account. Security puts them out at once, on [the page for a bad hour](http://approve.pavedroads.localhost:7080/hurry). Their sign-in ends with it, so within five minutes they can't type a word into the look any more.

## Afterwards

- The tool shows no password and has no way into the database. So nothing has to be changed.
- You saw a secret all the same? Tell Security, and set a new one today: [Set a secret](set-a-secret.md).
- Write what you found into the incident, so that nobody has to look twice.

## Never

Never change a customer's data by hand. If a booking is wrong, a new entry puts it right, in a change that somebody has read.
