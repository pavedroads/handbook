---
kind: do
says: "A new team starts with one line: its lead."
owner: platform
look-again: 2027-06-25
needs: [pave, people]
---

# Start a team

A team can start with one person. That person leads it and is its first approver.

1. Find a buddy team. It reads your changes while you are alone, and steps in when nobody of you is there. Choose one whose code is close to yours, and talk to it first. It can be a lot of reading.
2. Ask:

    <!-- try: run -->
    ```console
    $ pave team create merchants --buddy checkout --purpose "Brings new merchants in"
    ```

3. One person from Security agrees. The buddy team hears of it, and nothing waits for it.
4. A minute later you have a team on GitHub, a board, and a wiki with five pages to begin with. The wiki is the repository `team-merchants`.
5. Add your people:

    <!-- try: run, as ines-carvalho -->
    ```console
    $ pave team add a-real-account --team merchants --role engineer
    ```

6. [Start your first app](../paths/start-an-app.md).

## What the team decides alone

Everything on its board and in its wiki. The platform only sees to it that both exist, and that the right people get in. Nobody counts your pages.

## If it does not work

- **"The buddy does not exist":** Platform stands in until it does. A reminder stays in the check.
- **Somebody can't get in:** they have to accept the invitation of GitHub, within seven days, with a second factor. `pave team status merchants` shows who has not.
