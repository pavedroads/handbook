---
kind: do
says: An image stands on a base that nobody has approved.
owner: security
look-again: 2027-06-25
needs: [create, custom]
---

# This base is not ours

**You read:** which line of the `Dockerfile` does not fit, and which base to use. Exit code 6.

**It means:** everything in the base runs with your app, and you never see it. So we use a few bases that somebody has checked, copied and signed.

**What to do now**

- Take the first line that the answer gives you. For Java and Node there is one each.
- The `Dockerfile` of a normal type has three kinds of lines: `FROM` one of ours, `COPY` from `build/` to `/app/`, and `ENTRYPOINT`. Everything else belongs into the build before it.
- You need a shell or a package of Debian? Use the type `custom` and the base `debian-13`. Somebody from Security agrees.
- Your language is not on the list? [Tell us](https://github.com/pavedroads/handbook/issues/new?template=wish.yml) who would use it, and how often.

The rule behind it is [SEC-10](../rules/sec-10.md).
