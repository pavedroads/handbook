---
kind: do
says: A program still runs an image that Security blocked. It goes on until somebody stops it.
owner: security
look-again: 2027-03-25
needs: [blocks, alarms, more-alarms]
---

# Alarm: a blocked image still runs

**It says:** only where to look, because strangers read our issues too. Behind our sign-in, on [the first page of the approval machine](http://approve.pavedroads.localhost:7080), Security reads the program, the cluster and the blocked image.

**It means:** Security blocked this image. It starts nowhere any more. But what ran already goes on, because a block stops nothing by itself.

## Do this first

You are from Security. Everybody else: call Security, and touch nothing.

1. Read why it was blocked: its line in [`blocked.yaml`](https://github.com/pavedroads/security-guardrails/blob/main/blocked.yaml) names a record.
2. Is somebody inside, or does the image send out what it should not? Stop the app now. All of its data stays:

    <!-- try: run, as amara-mensah -->
    ```console
    $ pave app pause payouts --reason "Security blocked its image"
    ```

3. Can it wait? Then its team brings out a version with a good image. The old one ends with that, and the alarm too.

## Good to know

A program that Kubernetes puts somewhere else has to start again, and a blocked image can't. So an app that is left alone can fail later, at a bad moment. Decide today.
