---
kind: do
says: From an idea to a running app in ten minutes, without asking anybody.
owner: platform
look-again: 2027-03-25
needs: [create, portal]
---

# Start an app

<!-- facts: platform-golden-paths/paths/start-an-app.yaml -->

You need: `pave`, and a team in which you are engineer or approver.

1. Sign in, once a day:

    <!-- try: run -->
    ```console
    $ pave login
    ```

2. Choose a type. Ask who starts the work: another program (`api`), a person in a browser (`web`), a message (`worker`), or the clock (`job`). Leave `--type` out, and Pave asks you. The type also stands in the name of the repository, for good.

3. See what would be made, and what it costs:

    <!-- try: run, and answer --purpose "Sells gift cards, and takes them as money" --tier standard --data confidential -->
    ```console
    $ pave app create gift-cards --type api --plan
    ```

    <!-- try: printed by Pave, with gift-cards in place of lunch -->
    ```text
    Plan, from the path "start an app":
    + repository pavedroads/product-api-gift-cards
    + owner checkout (approvers: Sofia and Yuki)
    + starter code in Node, with one component api
    + runs at http://gift-cards.development.pavedroads.localhost:7080
    + cost about £14 a month
    ```

    The app is called `gift-cards`. Only its repository has the longer name: [how repositories are called](https://pavedroads.github.io/handbook/look-up/repositories/#how-they-are-called).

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

- a repository, `product-api-gift-cards`, with working code, tests and a pipeline, and a copy of it in a folder of that name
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
