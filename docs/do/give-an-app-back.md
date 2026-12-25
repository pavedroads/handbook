---
kind: do
says: Hand an app to another team, or end it for good.
owner: platform
look-again: 2027-03-25
needs: [command, create, yes-page]
---

# Give an app back

Your team does not want an app any more. There are two ways: another team takes it, or it ends.

## Another team takes it

1. Talk to them first. They get the code, the alarms, the cost and the questions.
2. Ask:

    <!-- try: run -->
    ```console
    $ pave app move reports --team checkout
    ```

3. An approver of each team says yes. One of the two may be the person who asked.
4. After the merge the other team owns it: the repository, the rights, the alarms and the budget. Your team can no longer change it.
5. Go through the open cards together. Pave lists them in the request.

Nothing stops while this happens, and no customer notices.

## It ends

1. See who still calls it, and what would be lost:

    <!-- try: run -->
    ```console
    $ pave app retire fees --plan
    ```

2. Talk to every team on that list. They take the line out of `calls` and put that live. Pave refuses to end an app while [somebody still calls it](../no/still-called.md).
3. Ask without `--plan`:

    <!-- try: run -->
    ```console
    $ pave app retire fees
    ```

4. A second person agrees. One of the two is an approver.

## What stays

- The data stays, locked, for as long as `keep` in `app.yaml` says. For payments that is five years, because the law asks for it.
- The repository stays, closed. Everybody can still read it.
- The run records stay for a year longer than the app.
- The name is never given again.

Changed your mind? Until the last step nothing has happened. After it, the way back is a new app with a new name.
