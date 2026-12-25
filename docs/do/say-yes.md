---
kind: do
says: What the page asks you, what to look at, and how to say no.
owner: security
look-again: 2027-03-25
needs: [yes-page]
---

# You are asked for a yes

Somebody wants to put a version live, or needs something that takes two people. The question reached you through a link that ends with a number, such as `R-1077`.

1. Open the link yourself, or list everything that waits for you:

    <!-- try: run -->
    ```console
    $ pave todo
    ```

2. Read what will change. The page shows every value, not only a version number. It says who wrote each change and who read it.
3. Ask yourself three questions:
    - Did I expect this today?
    - Do I understand each line?
    - Is somebody there for the next hour, if it goes wrong?
4. Say yes with your key: a finger, a face or a PIN. One touch is for this one change. The next change asks again.

Or say no, on the same page. Write why: your reason goes into the run record, and the person who asked reads it. This command opens the page too:

<!-- try: run -->
```console
$ pave refuse R-1077
```

## Before you touch your key

- The address in your browser begins with `approve.pavedroads.localhost`. Your key answers no other page.
- We never ask for a yes by phone, in a chat, or on a page inside another page.

## If it does not work

- **"No. You are an engineer":** only an approver puts a version live. The page names who is asked now.
- **A proof is missing:** the page says which one, such as "Porthos has to look again". That is our scanner. Nothing is signed, and nobody can say yes until it is there.
- **You did not expect this at all:** say no, and read [That was not me](that-was-not-me.md).
