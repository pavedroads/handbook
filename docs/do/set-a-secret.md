---
kind: do
says: Give a component a secret that nobody can read back.
owner: platform
look-again: 2027-03-25
needs: [command, secrets]
---

# Set a secret

You need: the value, and a component that lists the name.

1. Write the name into `app.yaml`, at the one component that needs it:

    <!-- try: lines of app-file -->
    ```yaml
    components:
      sender:
        type: worker
        secrets: [CARD_PROCESSOR_KEY]
    ```

2. Set the value for staging. Pave asks for it and does not show what you type:

    <!-- try: read, because the command has no key of a cluster yet, so it can not seal -->
    ```console
    $ pave secret set refunds/CARD_PROCESSOR_KEY --env staging
    ```

3. Try it there. Then set the value for production:

    <!-- try: read, because the command has no key of a cluster yet, so it can not seal -->
    ```console
    $ pave secret set refunds/CARD_PROCESSOR_KEY --env production
    ```

    Production needs a second person. Your laptop seals the value first, and shows a number. The other person sees the same number on their page. Read it to each other, and then they say yes.

The program gets the value at its next start.

## If it fails

- **"refunds has no secret called CARD_KEY":** the name does not stand in `app.yaml`, or it is spelled differently there.
- **The numbers are not the same:** say no, and tell Security. Somebody has changed the value on its way.

## Never

- Never put a value into `app.yaml`, a commit, a chat or a card. If it happened, the value is public. [What to do now](../no/something-private.md).
- Never ask a colleague to read a value to you. Nobody can: no command, page or log shows it again.
