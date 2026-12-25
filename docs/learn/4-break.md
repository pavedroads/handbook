---
kind: learn
says: Break your practice app on purpose, and see how the platform tells you.
owner: platform
look-again: 2027-03-25
needs: [command, create]
---

# 4. Break it

You learn a tool best when it says no to you. So break your app now, on purpose. Nobody is called, and nobody is angry.

## Three ways to break it

Do all three, one after the other. Each one is stopped at another place.

### A call to somebody who has not opened the door

Add this line to the component `api` in `app.yaml`:

<!-- try: shown, because the check needs the files of all apps -->
```yaml
    calls: [ledger]
```

Run `pave app check`. It says no: a practice app can't call a real one, and `ledger` has not opened its door to you either. Nothing was sent anywhere. Take the line out again.

**Stopped at:** your desk.

### A program that starts as root

Add a line `USER root` to the `Dockerfile`, push it, and open a pull request. The check is red. It names the line, the rule [SEC-10](../rules/sec-10.md) and what belongs there. Close the pull request.

**Stopped at:** the pull request.

### A program that starts and is ill

This one gets further. Change the code so that `/health` answers with an error. Let the test that guards it fail, and then change that test too, as somebody in a hurry would. Push, and merge.

Every check is green, because every check only knows what the tests say. The image is built and starts in development.

<!-- try: run -->
```console
$ pave app status practice-owen
```

The status says that the new version does not get healthy, since when, and what it waits for. Staging still runs the old version, because nothing leaves development before it is healthy there.

**Stopped at:** development.

## What you saw

Each check stops what it can see. The next one is there for what the first one missed. In production there is one more: a new version gets 10% of the calls first, and [goes back by itself](../understand/how-a-version-takes-over.md) if it does worse than the old one.

[Next: mend it](5-mend.md){ .next }
