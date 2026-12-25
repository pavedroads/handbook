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
5. While you may look, an issue in the app's repository tells whoever is on call. It names the app and the time, and neither you nor your reason. Some minutes after the look it closes by itself.
6. The look ends by itself, also when Pave is down. The word `end` ends it sooner. You closed the window? Ask once more, and you are back in the same look.

## Afterwards

- The tool shows no password and has no way into the database. So nothing has to be changed.
- You saw a secret all the same? Tell Security, and set a new one today: [Set a secret](set-a-secret.md).
- Write what you found into the incident, so that nobody has to look twice.

## Never

Never change a customer's data by hand. If a booking is wrong, a new entry puts it right, in a change that somebody has read.
