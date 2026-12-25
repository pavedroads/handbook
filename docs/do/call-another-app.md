---
kind: do
says: Open a way between two apps. The app that is called opens first.
owner: platform
look-again: 2027-06-25
needs: [create, passes]
---

# Call another app

A way between two apps opens only when both files agree. So there are two pull requests, and the order matters.

You want `refunds` to call `payments`:

1. **The called app opens its door.** Ask its team, or send them the pull request yourself. In `app.yaml` of `payments`:

    <!-- try: lines of app-file of payments -->
    ```yaml
    components:
      api:
        type: api
        openTo:
          refunds: [read]
    ```

    `read` is an action. Which actions there are stands in the description of the api. `read` never changes anything.

2. **When that is merged, your app says that it calls.** In `app.yaml` of `refunds`:

    <!-- try: lines of app-file -->
    ```yaml
    components:
      api:
        type: api
        calls: [payments]
    ```

3. **Your program sends its pass.** It finds the address in its settings, as `PAYMENTS_URL`, and the pass in the file `/run/passes/payments`. With the starter code one line does both:

    <!-- try: shown, because it is the code of your own app -->
    ```ts
    const { status, body } = await call('payments', 'GET /payments/p-17')
    ```

    In your own code, send the header `Authorization: Bearer <pass>`, and read the file for each call: the pass is new every hour. The called app looks at it, and then knows who calls and what they may do.

4. **Try it on your laptop.** Write into `tests/stand-ins/payments.json` what `payments` answers. `pave app run` plays it, and your tests can use the same file.

An open door that nobody uses yet does no harm. A call to a closed door is refused at your desk, by `pave app check`.

## If it fails

- **"payments is not open to refunds":** step 1 is not merged yet. See [The door is closed](../no/door-is-closed.md).
- **It works in staging, and `promote` says no:** `payments` runs in production without that door. Its team has to put its version live first.
- **`payments` answers 401:** your program sent an old pass, or a wrong one. **403:** it sent none, or the door is not open for this action. The answer names the line that would open it.
- **`pave app logs` says "blocked":** your program calls somebody who does not stand in the file. Either add the line, or find out why it calls.

## To end it

The caller goes first. Take the line out of `calls`, put that live, and then the other team closes the door.

To call another company, take the path [Connect a partner](../paths/connect-a-partner.md).
