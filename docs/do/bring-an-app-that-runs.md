---
kind: do
says: Let an app that already runs join the platform, without changing its code.
owner: platform
look-again: 2027-06-25
needs: [command, create]
---

# Bring an app that runs already

You need: the code in a repository, and a team that owns it.

1. In the repository, ask for what would happen:

    <!-- try: run, and answer --purpose "Counts what we sold" --tier standard --data internal -->
    ```console
    $ pave app create reports --type api --plan
    ```

2. Run it without `--plan`. Pave opens one pull request with two files: `app.yaml` and the pipeline. It touches nothing else.

3. Read `app.yaml` and fill in what Pave could not know: who may call the app, whom it calls, and what it keeps.

4. If your Dockerfile has another shape than ours, the component gets the type `custom`. That leaves the path. The rules stay on, and somebody from Security agrees to that line. Each month we ask you what was missing.

5. Merge. The app comes to development, then to staging. Move your data and your users when you are ready.

## If it fails

- **"This base is not ours":** your image stands on a base that nobody has approved. See [SEC-10](../rules/sec-10.md).
- **It starts as root:** no program does here. See [SEC-07](../rules/sec-07.md).
- **It keeps files on its own disk:** they are gone at the next start. Use a database, or `files`.

## Later

A component with one of the four types can take the place of the `custom` one, piece by piece. A type is for good, so you add the new component beside the old one, move the calls, and take the old one out.
