---
kind: do
says: An address, an e-mail address or a key does not belong into a public repository.
owner: security
look-again: 2027-06-25
needs: []
---

# Something private is in the change

**You read:** that a line holds something private. The answer names the file and the line, and does not repeat what it found.

**It was public already.** Everybody could read it from the moment you pushed it, also in a branch. Taking it out does not make it secret again.

**What to do now**

1. **A key, a password or a token:** change it now, where it came from. Then tell Security. Only then clean the branch.
2. **An address of a machine or a network:** take it out, and write what it is in place of where it is: "the machine of the demo".
3. **An e-mail address or a name of a person:** take it out, and ask that person whether they mind that it was there.
4. Push again. The old commit stays readable for whoever knows its number, so step 1 counts, not the cleaning.

**It is no private thing?** An example address ends with `.example`, and an example account is called `a-real-account`. The addresses `198.18.0.0/15` are for tests, and pass.
