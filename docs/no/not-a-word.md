---
kind: do
says: A key, a word or a command that Pave does not know, with the one you probably meant.
owner: platform
look-again: 2027-06-25
needs: [command]
---

# Not a word we know

**You read:** "app.yaml line 11: openFor is not a key. Did you mean openTo?" Exit code 3.

**It means:** we read every word in the file. We do not skip one that we do not know, because then a door that you thought was closed could stay open.

**What to do now**

1. Go to the line that the answer names.
2. If it names another word, that is almost always the right one.
3. Without a guess, look at the list of keys: [every key of app.yaml](https://github.com/pavedroads/specs/tree/main/contracts/app-file).
4. Run `pave app check` again.

**Nothing was changed.** No other part of the file was used.
