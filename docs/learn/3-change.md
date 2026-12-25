---
kind: learn
says: Make a change, and follow it from your laptop to staging.
owner: platform
look-again: 2027-03-25
needs: [command, create]
---

# 3. Change it

Now you do what you will do every day: change something, and see it run.

## Get the code

Pave has already copied the repository into a folder with the name of the app.

<!-- try: shown, because it needs the repository that you just made -->
```console
$ cd practice-owen
$ git switch -c say-hello
```

Open `app.yaml`. It is short, because everything else has a safe default. It says what the app is, and never how to run it.

## Change two things

1. In `src/`, change the text that the app answers with.
2. In `app.yaml`, change `purpose` to a sentence of your own.

## Check at your desk

<!-- try: read, because it compares with the apps on GitHub, and there are none yet -->
```console
$ pave app check
```

This is the same check that runs on the pull request, so you learn here what would be refused there. It takes seconds.

Try a mistake too. Write `openFor:` in place of `openTo:`, and check again:

<!-- try: app check, with openFor in place of openTo -->
```text
app.yaml line 11: openFor is not a key.
Did you mean openTo?
```

A good no says which line, and what you probably meant. Put `openTo` back.

## Send it

<!-- try: shown, because it needs the repository that you just made -->
```console
$ git commit -am "Say hello"
$ git push
```

Open the link that `git push` prints, and make the pull request. After a few minutes you see green checks, and a link to a test copy with your change in it. Look at it.

For a real app a colleague would read it now. For a practice app the check `approval` passes by itself, and says so.

## Merge it, and follow it

Press "Merge" on GitHub. From here nobody presses anything: the version is built once, signed, and started in development. When it is healthy there, it goes to staging.

<!-- try: run -->
```console
$ pave app status practice-owen
```

[Next: break it](4-break.md){ .next }
