---
kind: learn
says: Break your practice app on purpose, and see how the platform tells you.
owner: platform
look-again: 2027-03-25
needs: [create, steps]
---

# 4. Break it

You learn a tool best when it says no to you. So break your app now, on purpose. Nobody is called, and nobody is angry.

## Three ways to break it

Do all three, one after the other. Each one is stopped at another place. Begin with a new branch, from what is on `main` now:

<!-- try: run in the app -->
```console
$ git switch main
$ git pull
$ git switch -c break-it
```

### A call to somebody who has not opened the door

In `app.yaml`, write `{type: api, calls: [ledger]}` in place of `{type: api}`. Then run `pave app check`:

<!-- try: pave app check answers, with {type: api, calls: [ledger]} in place of {type: api} -->
```text
app.yaml line 9: ledger is not open to practice-owen.
Ask settlement to add 'practice-owen: [...]' under openTo in product-api-ledger/app.yaml.
```

It says no, and whom you would have to ask. Nothing was sent anywhere. Take the call out again.

**Stopped at:** your desk.

### A program that starts as root

In the `Dockerfile`, write a line `USER root` above the last one. Commit it, push the branch, and open a pull request. The check is red. It names the line, the rule [SEC-10](../rules/sec-10.md) and what belongs there. Take the line out again.

**Stopped at:** the pull request.

### A program that starts and is ill

This one gets further. The platform asks every app all the time whether it is well, at the address `/health`. In `src/platform/serve.ts`, look for `isWell = () => true`. Write `false` in place of `true`:

<!-- try: written into src/platform/serve.ts, in place of isWell = () => true -->
```ts
isWell = () => false
```

Your app still does its work, but from now on it says that it is ill. Run `npm test`. Everything is green, because no test asks for its health. So send it, and merge the pull request:

<!-- try: run in the app -->
```console
$ git commit -am "Say that we are ill"
$ git push -u origin break-it
```

The checks are green too: they only know what the tests say. The image is built and starts in development.

<!-- try: run -->
```console
$ pave app status practice-owen
```

The status says "not healthy" for development, how long the new version is on its way, and what it waits for. Staging still runs the old version, because nothing leaves development before it is healthy there.

**Stopped at:** development.

## What you saw

Each check stops what it can see. The next one is there for what the first one missed. In production there is one more: a new version gets 10% of the calls first, and [goes back by itself](../understand/how-a-version-takes-over.md) if it does worse than the old one.

[Next: mend it](5-mend.md){ .next }
