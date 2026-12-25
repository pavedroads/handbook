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

2. A second person who works on the app says yes.
3. For 60 minutes at most a small tool of ours runs beside the program. You type one word at a time, and it answers:

    <!-- try: shown, because it is what the tool answers -->
    ```text
    look> health
    /health says 200 after 52 ms
    /ready says 200 after 21 ms
    ```

    The words are `state`, `health`, `memory`, `connections`, `files`, `settings` and `lines`. It is no shell, and it changes nothing. A setting that could be a secret reads `(hidden)`.

4. Each word that you type goes into the run record.
5. The look ends by itself, also when Pave is down. The word `end` ends it sooner.

## Afterwards

- The tool shows no password and has no way into the database. So nothing has to be changed.
- You saw a secret all the same? Tell Security, and set a new one today: [Set a secret](set-a-secret.md).
- Write what you found into the incident, so that nobody has to look twice.

## Never

Never change a customer's data by hand. If a booking is wrong, a new entry puts it right, in a change that somebody has read.
