---
kind: do
says: Nothing starts that our own shared build did not make and sign. What to do when it says no.
owner: security
look-again: 2027-03-25
needs: [signatures, dependabot]
---

# SEC-01: only images that carry our signature

<!-- facts: security-guardrails/rules/sec-01.yaml -->

## Why

Whoever gets into one place, such as our registry, must not be able to run a program of theirs with our customers' money. So a name and a tag count for nothing. Only the signature of our shared build does, and each cluster checks it at every start.

## When it says no

When a cluster refuses something because of this rule, its answer begins with "SEC-01:". You read:

| After "SEC-01:" | What to do |
|---|---|
| "no build record of ours" | Somebody built this image by hand. Merge your change, and let the shared build make it |
| "nobody said yes to this image in production" | Ask for it: `pave release promote` |
| "the permit names another app, another environment or another image" | The same. A permit is for one version in one place |
| "an image is named by our own store and its digest" | Take the tag out. Pave writes the digest for you |
| "this is not our copy" | It is somebody else's program. Ask Platform for a copy of ours, with who would use it and how often |
| "Security blocked this image" | Go back to a version that is not blocked, and ask Security |
| "no shell in a running program" | [Ask for a look](../do/look-inside-production.md) in its place |
| "a setting that makes the program load other code" | Take out the setting. Such a setting starts code that nobody signed |

Your `ci.yml` calls the shared build by a branch, or in an old version? Then its signature does not count. Use a version that stands on [the list](https://github.com/pavedroads/security-guardrails/blob/main/build-versions.yaml). Dependabot opens the pull request for it.

**You did nothing of all this?** Then tell Security now. Somebody else may have tried it.

## No exception

There is none, for nobody. What works in its place: the shared build signs every image from `main` in about five minutes.

**One place works another way, on purpose.** Some programs of others have to run before a cluster can check anything: its network, its store of secrets, the check itself. For them two lists in [platform-clusters](https://github.com/pavedroads/platform-clusters) count. The first names what our store takes in, each with the digest of its maker. The second names what may start there. So the check never stands in the way of its own repair. No app runs in that place, and a program of ours needs our signature there too. Whoever looks after the machine can open a shell there, and nobody else.
