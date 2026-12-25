---
kind: do
says: Pave says you did something, and you did not. Stop it, alone, at once.
owner: security
look-again: 2027-03-25
needs: [yes-page, release, messages]
---

# That was not me

Pave tells you when something went live that you wrote, read or put live. If you did not do that, somebody else has your sign-in or your key.

1. Say so. The message names the number:

    <!-- try: run -->
    ```console
    $ pave refuse R-1077 --not-me
    ```

    You need nobody for this. No command at hand, or Pave does not answer? [This page](http://approve.pavedroads.localhost:7080/not-me) lists every yes of yours. Choose the one that was not you, and press the button. It needs no key.

2. Tell Security. They have been called already, but a voice is faster.
3. Change the password of your GitHub account from another computer, and look at its list of sessions and keys.
4. Do not switch your laptop off, and do not clean it. Security wants to look at it.

## What happens now

- What waited is refused. If that release is running, every call goes back to the version before.
- You are signed out everywhere.
- Every yes of yours that was not used yet is asked again.
- The image is blocked until Security has read it.
- Your key counts again when somebody from Security has confirmed it.

## Was it a mistake?

Then nothing is lost. A colleague asks for the same version again tomorrow. Nobody will be angry about one alarm too many.
