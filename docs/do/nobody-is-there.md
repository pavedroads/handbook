---
kind: do
says: Your reader or approver is away. Who can help now.
owner: platform
look-again: 2027-06-25
needs: [yes-page, people]
---

# Nobody is there to say yes

First look at what the check `approval` says. It names who can help now, such as "Sofia, Yuki or Owen can read it".

- **You need a reader.** Anybody of your team or your buddy team will do: every engineer, every approver. You do not have to wait for a certain person.
- **You need an approver, and one of them is ill.** Somebody asks to mark that person as away, and an approver of your team or your buddy team agrees:

    <!-- try: run -->
    ```console
    $ pave team add checkout sofia-marques --away 2027-01-15
    ```

    When no approver of your team is left, the buddy team is asked by itself. The record says why.
- **You are alone in your team.** That is allowed. Your buddy team reads your changes, and you put them live.
- **Your buddy team does not exist yet.** Platform stands in.

## What does not help

- An exception from the second person. There is none, whoever asks. See [SEC-03](../rules/sec-03.md).
- A second account of your own. People are counted, never accounts.
- An agent. An agent is never one of the two.

## If it burns

Going back a version or stopping something takes one person, at once. See [Go back a version](go-back-a-version.md).
