---
kind: do
says: Pause an app, a job or an agent, and start it again.
owner: platform
look-again: 2027-06-25
needs: [stop, agent-switch, messages]
---

# Stop something

You may pause an app of your team, or any app while you are on call. You need nobody else.

1. Stop it. All data stays:

    <!-- try: run, as chloe-dubois -->
    ```console
    $ pave app pause payouts/payout-file --reason "The bank asks us to wait"
    ```

    Without the part behind the slash the whole app stops.

2. The team is told on the pull request that brought the version there. Strangers can read that, so your reason stands in the run record only. The app stays stopped, also when a new version comes.

3. Start it again. One person of the team is enough. It goes on as soon as its line has left Git, and that can take some minutes:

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

## An agent

Everybody of ours may stop one, alone and at once:

<!-- try: run -->
```console
$ pave agent pause upkeep --reason "Too many pull requests"
```

With `all` in place of the name every agent stops. No command at hand? One touch on [the page for a bad hour](http://approve.pavedroads.localhost:7080/hurry) does the same.

The agent takes no other step, and a person of the app's team gets what is there. Apps, releases and Dependabot go on.

To let it go on takes two people, and one of them is from a team that uses it or from Security: `pave agent resume upkeep`.

## If it does not work

- **"Security stopped it":** what Security stopped, only Security starts again.
- **Customers feel it:** that is what stopping means. If one version is bad, [go back a version](go-back-a-version.md) in place of this.
