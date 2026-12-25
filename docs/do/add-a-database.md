---
kind: do
says: Give your app a database, in one command and one pull request.
owner: platform
look-again: 2027-03-25
needs: [create, stores, more-alarms]
---

# Add a database

You need: an app of your team, and its repository on your laptop.

1. Write the block. In the repository of your app:

    <!-- try: run, and answer --purpose "Remembers every refund" --keep "5 years" -->
    ```console
    $ pave app add db --type database
    ```

    Pave asks what the database is for, and how long its data has to stay. It then writes one block below `resources` in `app.yaml`.

2. Say which component uses it. Only the ones you name can reach it:

    <!-- try: lines of app-file -->
    ```yaml
    components:
      api:
        type: api
        uses: [db]
    resources:
      db:
        type: database
        purpose: Remembers every refund
        keep: 5 years
    ```

3. Add the steps that make your tables, as numbered files beside the ones that are there. The app runs each new step once, at its start.

4. Check, push and merge, as with every change. Your program finds the address and the password in its settings. Nobody types them.

## How long it takes

About three minutes in each environment. `pave app status refunds` says what it waits for.

## If it fails

- **"not ready, waiting for the database" for longer than ten minutes:** it is not you. No alarm rings for it, so tell Platform. [Ask Platform](https://github.com/pavedroads/team-platform/blob/main/ask-us.md).
- **The app does not start after a new step:** the step failed. `pave app logs refunds --env staging` shows it. Mend the step in a new pull request. Never change a step that ran already.

## Good to know

- `keep` means at least this long, also in the copies.
- **Data is gone?** Tell Platform at once. Production has a backup: a whole copy each night, and every change within five minutes. In a trial a lost database answered again after 50 seconds, without the last few seconds before the loss. Another time nearly four minutes were gone. Development and staging have no backup.
- A new name for a database is a new, empty database. Pave stops, shows [what would be lost](../no/would-be-lost.md), and asks an approver.
- No other app can read your database. Others use your api.
- Bigger? Write `environments: {production: {size: medium}}` in its block.
