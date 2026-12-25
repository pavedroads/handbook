---
kind: do
says: Let one app call another company, or let it call us.
owner: security
look-again: 2027-03-25
needs: [partners, more-alarms, ends]
---

# Connect a partner

<!-- facts: golden-paths/paths/connect-a-partner.yaml -->

A partner is another company: a bank, a card processor, an identity check. Every way out is closed until Security opens it, for one app and for the data that you name.

1. Ask:

    <!-- try: run, as ines-carvalho, and answer --reason "Check a business is real" --sends "name, address, company number" -->
    ```console
    $ pave partner request identity-check --app merchant-app
    ```

    Pave asks why you need it, and what data leaves us. Name each kind: "name, address, company number".

2. Wait for a person. For a company that we have checked before, somebody from Security answers on the same working day. For a new company, contract, papers and risk come first. That takes weeks, so ask early.

3. After the yes, add the line that you read in the answer, at the one component that needs it:

    <!-- try: lines of app-file -->
    ```yaml
    components:
      web:
        type: web
        openTo: [public]
        calls: [partner/identity-check]
        secrets: [IDENTITY_CHECK_KEY]
    ```

4. [Set the secret](../do/set-a-secret.md) that the partner gave you.

5. Try it in staging. There the way leads to the test address of the partner.

6. [Ship the change](ship-a-change.md).

## It ends

A yes is good for one year at most. Sixty days before its end you are asked whether you still need it. Without a new yes nothing new ships with this partner. What runs keeps running.

## To undo it

Take the line out of `calls`, and put that live. The way closes.

## If it fails

- **"blocked" in the logs, although Security said yes:** the line is missing at the component that calls. A door is for one component, not for the whole app.
- **The partner wants to call us:** that is another request. The answer names the action you open, such as `partner/card-processor: [reply]`.
- **The partner is down:** your app has to wait and try again. No alarm knows partners yet. The alarm of your own app rings, and its logs name the partner.
