---
kind: do
says: Our scanner found a key or a password in an image, or in the history of a repository. Change it today.
owner: security
look-again: 2027-03-25
needs: [porthos]
---

# A key got out

**You read:** a finding of Porthos, our scanner. It names a file, a line and a kind of key, and never shows the key itself.

**It means:** a key or a password lies in an image, or in an old commit of a repository. Everybody could read it since then. So it is used up, also when nobody seems to have found it.

**What to do now**

1. **Get a new one**, where the old one came from. [Set it](../do/set-a-secret.md) for each environment, and see that your program works with it.
2. **End the old one** at the same place. Not later: until then everybody who read it can use it.
3. **Try the old one**, and see that it is refused. Only this proves that it is over.
4. **Ask for its records.** Whoever gave you the key can say when it was last used, and from where. A use that was not yours is for Security, now, by voice.
5. **Put the label `key-is-changed` on the finding.** Porthos looks again and closes it. The label counts for this one key: another key in the same file is a new finding.

**Do not begin with the history.** A cleaned branch hides the key from you, not from those who have it. Take it out of the code after step 3.

**It is no key?** Write into the finding what it is, and put the same label on it. Somebody from Security reads that.

**So that it does not come back:** a program reads its secrets from [a setting that Pave fills](../do/set-a-secret.md), never from a file beside the code. A test takes a value that it makes up itself.
