---
kind: do
says: From an idea to a running app in ten minutes, without asking anybody.
owner: platform
look-again: 2027-03-25
needs: [command, create]
---

# Start an app

<!-- facts: golden-paths/paths/start-an-app.yaml -->

You need: `pave`, and a team in which you are engineer or approver.

1. Sign in, once a day:

    <!-- try: run -->
    ```console
    $ pave login
    ```

2. Choose a type. Ask who starts the work: another program (`api`), a person in a browser (`web`), a message (`worker`), or the clock (`job`). Leave `--type` out, and Pave asks you.

3. See what would be made, and what it costs:

    <!-- try: run, and answer --purpose "Sells gift cards, and takes them as money" --tier standard --data confidential -->
    ```console
    $ pave app create gift-cards --type api --plan
    ```

4. Make it. Pave asks for the purpose, how much it matters, and what data it holds:

    <!-- try: run, and answer --purpose "Sells gift cards, and takes them as money" --tier standard --data confidential -->
    ```console
    $ pave app create gift-cards --type api
    ```

5. Wait until it is ready:

    <!-- try: run -->
    ```console
    $ pave app status gift-cards --wait
    ```

## What you have now

- a repository with working code, tests and a pipeline
- an app that answers at `http://gift-cards.development.pavedroads.localhost:7080`
- a page in the portal, with logs and figures
- an owner: your team

It is closed. Nobody can call it until a line in its file opens a door.

## If it fails

| You read | Whose turn | What to do |
|---|---|---|
| "A name is never given twice" | yours | [Choose another name](../no/name-is-taken.md) |
| "Over the budget" | your lead's | [Ask for a higher budget](../no/over-the-budget.md), or end something |
| "We could not reach ..." | ours | [Run the same command again later](../no/our-turn.md). It carries on |

## Next

[Add a database](../do/add-a-database.md), [call another app](../do/call-another-app.md), or [ship a change](ship-a-change.md).
