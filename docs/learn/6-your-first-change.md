---
kind: learn
says: Take the card with your name on it, and bring it to customers before the evening.
owner: platform
look-again: 2027-03-25
needs: [create, test-copy, release]
---

# 6. Your first change

On the team's board there is a card with your name on it. Your lead picked something small and real.

<!-- try: run -->
```console
$ pave team open checkout
```

## 13:00 Understand the card

Read it twice, and say in one sentence what will be different for whom. If you can't, ask your guide. That sentence becomes the first line of your pull request.

Clone the repository of the app and run `pave doctor` in it. The one of `payments` is called `product-api-payments`, and the others stand in [the list](https://pavedroads.github.io/handbook/look-up/repositories/#apps). Then start the app on your laptop:

<!-- try: read, because it needs Docker and the code of an app -->
```console
$ pave app run
```

It has a small database of its own with test data. Nothing you do there reaches a colleague or a customer.

## 14:30 Open the pull request

Small is good: a change that somebody can read in ten minutes gets read today. In the text say what changes, for whom, why, and how you tried it.

A colleague reads it, on a test copy with its own address. They write what they do not understand. That is no mark for you: the next reader would have asked the same.

When they say yes and every check is green, you merge it yourself.

## 16:00 Ask for production

<!-- try: run -->
```console
$ pave release promote payments
```

You are an engineer, so Pave asks the approvers of your team. One of them sees every value that will change, and who wrote and who read it. After their yes the new version gets 10% of the calls, then 50%, then all of them. In a busy app that takes about an hour.

<!-- try: run -->
```console
$ pave release status payments
```

## You are done when

The status says `Latest`. The run record names you as the one who wrote it.

Write one more sentence into the team's wiki: what would have saved you ten minutes today? The next new person thanks you.
