---
kind: do
says: A rule stops you, and the fix takes longer. How to ask for more time.
owner: security
look-again: 2027-03-25
needs: [partners, ends]
---

# Ask for more time with a rule

An exception lets one app wait with one rule, for 30 days at most. It is for the day when the fix is not possible yet, not for the day when it is unpleasant.

1. Look first whether there is a fix. The answer of Pave names it when there is one.
2. Ask:

    <!-- try: run, as chloe-dubois, and answer --reason "The new library breaks our file" --protects "Nobody can call the job" --until 2027-01-20 -->
    ```console
    $ pave exception request SEC-04 --app payouts
    ```

3. Pave asks you three things: why it has to wait, what protects us until then, and the last day. Do not write the public number of a flaw into the reason. Strangers can read it.
4. One person from Security says yes or no, with a reason.

Then the app can go live again, with a reader and an approver, as always. The exception stands on the page for the yes, on the app's page and in `pave why`.

## It ends by itself

Seven days before the last day your team is told. After it the rule holds again for everything new. What runs keeps running. If attackers begin to use the flaw, the exception ends that day.

## Two rules know no exception

- [SEC-01](../rules/sec-01.md), our signature. Build the image with our shared build.
- [SEC-03](../rules/sec-03.md), the second person. [Nobody is there](nobody-is-there.md) says who can help.
