---
kind: do
says: Pause an app or a job, and start it again.
owner: platform
look-again: 2027-06-25
needs: [release, messages]
---

# Stop something

You may pause an app of your team, or any app while you are on call. You need nobody else.

1. Stop it. All data stays:

    <!-- try: run, as chloe-dubois -->
    ```console
    $ pave app pause payouts/payout-file --reason "The bank asks us to wait"
    ```

    Without the part behind the slash the whole app stops.

2. The team is told, with your reason. It stays stopped, also when a new version comes.

3. Start it again. One person of the team is enough:

    <!-- try: run, as chloe-dubois -->
    ```console
    $ pave app resume payouts/payout-file --reason "The bank is ready"
    ```

## A job that failed or was missed

<!-- try: run, as chloe-dubois -->
```console
$ pave app start payouts/payout-file --reason "The run of last night failed"
```

It runs with the same key as the missed one, so nothing is sent twice. An extra run in production takes two people.

## If it does not work

- **"Security stopped it":** what Security stopped, only Security starts again.
- **Customers feel it:** that is what stopping means. If one version is bad, [go back a version](go-back-a-version.md) in place of this.
