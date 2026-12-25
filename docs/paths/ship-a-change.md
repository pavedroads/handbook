---
kind: do
says: From your laptop to every customer, and back if it does worse.
owner: platform
look-again: 2027-03-25
needs: [create, test-copy, release, rollback]
---

# Ship a change

<!-- facts: platform-golden-paths/paths/ship-a-change.yaml -->

You need: a change in the repository of your app.

1. Check it at your desk. The pull request runs the same check:

    <!-- try: read, because it compares with the apps on GitHub -->
    ```console
    $ pave app check
    ```

2. Push it, and open a pull request. Choose its size with a label: `patch`, `minor` or `major`. Without one it is a patch.

    Does it bring a new page, and a button that leads there? Make two changes of it: the page now, the button one version later. [Why](../understand/how-a-version-takes-over.md#two-versions-at-the-same-time).

3. Somebody else reads it. They find a test copy with its own address in the pull request. [What they look at](../do/read-a-change.md).

4. Merge it. The version is built once and signed, then it runs in development, and after that in staging. You do nothing for that.

5. After 30 healthy minutes in staging, ask for production:

    <!-- try: run -->
    ```console
    $ pave release promote refunds
    ```

    You see every value that will change. If you are an engineer, the approvers of your team get the question. If you are an approver, you say yes yourself.

6. Watch, or go for a coffee:

    <!-- try: run -->
    ```console
    $ pave release status refunds
    ```

    The new version gets 10% of the calls, then 50%, then all. Each step takes ten minutes and 200 calls. If it does worse than the old one, every call goes back by itself.

It is done when the status says `Latest`.

## To undo it

<!-- try: run -->
```console
$ pave release rollback refunds --reason "Refunds are slow since this morning"
```

One person, no approval. [Go back a version](../do/go-back-a-version.md) says what goes back and what stays.

## If it fails

| You read | What to do |
|---|---|
| "Nobody else has read it yet" | [Ask a reader](../no/nobody-else-read-it.md). The answer names who can |
| "There is no room for a test copy" | The cluster is full. The copy starts by itself as soon as there is room. Read the change without it, or try it in development after the merge |
| "Not 30 healthy minutes in staging" | [Wait, or see why it is ill](../no/not-healthy-yet.md) |
| "Rule SEC-04" | [Bring in the fix](../rules/sec-04.md) |
| "waiting for calls" | Your app has few calls, so each step takes longer. After a day an approver is asked whether to go on |

## A first version, a worker, a job

- A **first version** has no old one to compare with. It stays closed for ten healthy minutes, then it opens.
- A **worker** starts one new copy beside the old ones. If it does as well as they do, the rest follow.
- A **job** runs twice outside production first. The second run must change nothing.
