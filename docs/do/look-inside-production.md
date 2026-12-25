---
kind: do
says: Look into a running app for one hour, with a second person.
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
3. For 60 minutes at most you have a shell beside the program, with a few tools. Your program itself has no shell, so there is less to break into.
4. Every command is written down. If that is not possible, the look closes.
5. It ends by itself, also when Pave is down.

## Afterwards

- The password of the database is changed. The app does not stop.
- If you could see the key of a partner, changing it is a task for today.
- Write what you found into the incident, so that nobody has to look twice.

## Never

Never change a customer's data by hand. If a booking is wrong, a new entry puts it right, in a change that somebody has read.
