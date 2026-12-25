---
kind: do
says: Our scanner could not look into a repository or at an image, or found more than it can list. What that means, and when somebody has to act.
owner: security
look-again: 2027-06-25
needs: [porthos]
---

# Porthos, our scanner, could not look

**You read:** a finding of Porthos, our scanner, that names one of our repositories, or an image that others made. It says that Porthos could not look at it, or that there are more keys in a repository than Porthos can list.

**It means:** nobody knows what lies there. That is not the same as "nothing found".

**What to do now**

- **The first day:** nothing. The next daily round tries again, and closes the finding when it could look.
- **A repository, the second day in a row:** somebody from Security finds out why. Most often it is one of these three:
    1. GitHub did not answer. Its [status page](https://www.githubstatus.com/) says so.
    2. The repository is larger than one look takes.
    3. A pull request from outside holds much more than it should. Read it before anything else, and close it if nobody knows what it is for.
- **An image that others made, the second day in a row:** somebody from Platform reads what its maker says about flaws, and looks whether there is a newer version. Only Security can open these findings today, so Security tells Platform. The scanner may know nothing of what is inside a very small image. Then the image stays in this finding.
- **More keys than it can list:** begin with those that are listed. [What to do with a key that got out](a-key-got-out.md). The next round then lists the others.

Everything else was looked at as always. One repository or image that can't be read never stops the round.
