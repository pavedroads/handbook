---
kind: do
says: A workflow names somebody else's action by a tag, and a tag can move.
owner: security
look-again: 2027-06-25
needs: [dependabot]
---

# An action without its commit

**You read:** a line in `.github/workflows/` that names an action by a version or a branch.

**It means:** whoever owns that action can move the tag to other code tomorrow, and it would run with the rights of your workflow. A commit can't move.

**What to do now**

1. Write the whole commit, and the version beside it as a comment:

    <!-- try: shown, because it is one line of a workflow -->
    ```yaml
    - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
    ```

2. Only GitHub's own actions and ours are allowed. For everything else run a plain command.

Dependabot moves the commit and the comment together, so nothing gets old.
