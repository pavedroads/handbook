---
kind: do
says: An image stands on a base that somebody checked, copied and signed. How to use one.
owner: security
look-again: 2027-03-25
needs: [signatures, custom, dependabot]
---

# SEC-10: an approved base, or our own copy

<!-- facts: security-guardrails/rules/sec-10.yaml -->

## Why

Everything in the base runs with your app, and you never see it. So we use a few bases. Somebody has looked at who makes them, and Porthos, our scanner, looks at them every day.

## When it says no

You read which line of the `Dockerfile` does not fit, and the line that belongs there. [This base is not ours](../no/base-not-ours.md) has the steps.

## Which bases there are

| For | Base | It has |
|---|---|---|
| Java 25 | `java-25` | Java, and nothing else. No shell |
| Node 26 | `node-26` | Node, and nothing else. No shell |
| type `custom` | `debian-13` | Debian with a shell |

The cards stand in [platform-images](https://github.com/pavedroads/platform-images), each with its maker and the month in which it ends. Write tag and digest. Dependabot opens a pull request when there is a new one.

## You need another base

[Tell us](https://github.com/pavedroads/handbook/issues/new?template=wish.yml) who would use it, and how often. Platform proposes it, Security agrees.
