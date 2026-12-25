---
kind: learn
says: Get the command, sign in, and see whether your laptop has what it needs.
owner: platform
look-again: 2027-03-25
needs: [install, pave]
---

# 1. Get ready

You get one program, sign in, and see whether your laptop is ready. It takes about ten minutes, most of it waiting for downloads.

## Get the command

`pave` is one file. On Linux with an Intel or AMD chip:

<!-- try: read, because there is no version to download yet -->
```console
$ mkdir -p ~/.local/bin
$ curl -fsSL https://github.com/pavedroads/pave/releases/latest/download/pave-linux-x64.gz | gunzip > ~/.local/bin/pave
$ chmod +x ~/.local/bin/pave
```

You have another computer, or your shell says "command not found"? [Installing](https://github.com/pavedroads/pave/blob/main/docs/install.md) has the rest.

## Sign in

<!-- try: run -->
```console
$ pave login
```

Your browser opens. Sign in with the account that your team knows. You see your name, your team and how long the sign-in lasts:

<!-- try: shown, because the name and the hour are yours -->
```text
Signed in as Owen Price, engineer in checkout, until 18:00
```

There is no password of ours, so there is none to forget. You sign in once a day.

## Look at your laptop

Go into any repository of your team, and ask:

<!-- try: read, because it looks at your own laptop -->
```console
$ pave doctor
```

It reads what this repository needs, and says what is missing and how to get it. It changes nothing. This handbook has no list of tools to install, because such a list is wrong a month later.

## You are done when

`pave doctor` ends without a "missing". If it says that GitHub or Pave does not answer, it is not you: go on reading, and try again in ten minutes.

[Next: build your practice app](2-build.md){ .next }
