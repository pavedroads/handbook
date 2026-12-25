---
kind: understand
says: Every app runs without us. What waits when a part of the platform is down, and what still works.
owner: platform
look-again: 2027-03-25
needs: [release, rollback, by-hand, more-alarms]
---

# When something of ours is down

The platform is built so that customers do not need it. If all of our own programs stop, payments still go through. Only changes wait.

| Down | Apps | New versions | Going back | What you do |
|---|---|---|---|---|
| **GitHub** | run | wait | works with `pave` when GitHub refuses at once. When it is silent, [see below](#what-we-have-seen) | wait |
| **Pave** | run | wait. One that is on its way goes on | by hand, whoever is on call | wait, or [go back by hand](../do/go-back-by-hand.md) |
| **Platform cluster** | run | wait | by hand | as above |
| **Approval machine** | run | wait, because nobody can say yes | works with `pave` | wait |
| **Figures** | run | wait, and a release on its way goes back | works | call Platform |
| **Our store of images** | run, but no new copy starts | wait | nobody has tried it | call Platform |
| **Development and staging** | run in production | wait, because a version has to be healthy in staging first | nobody has tried it | wait |
| **Porthos** | run | two named people sign in its place | works | nothing |
| **Internet** | run, but partners are out of reach | wait | by hand | wait |
| **Production cluster** | **down** | wait | does not help | the steps of Platform |

## Why it is like this

**What runs keeps what it needs beside it.** Images, signatures and the keys to check them lie in our own store next to the clusters. A program that starts again at night asks nobody outside.

**A date is checked when a person decides, never when a machine starts.** So nothing stops at midnight because a paper has run out.

**Going back needs less than going forward.** The version that ran an hour ago has its yes already.

## What we have seen

On 25 December 2026 we stopped parts of the platform on purpose, one after the other. Meanwhile a made-up café took a payment every second. Its customers were programs of ours.

| Stopped | For | Customers | Who was told |
|---|---|---|---|
| Pave | 10 minutes | noticed nothing. A release went on by itself, from 10% to 50% of the calls | whoever is on call, after 1 minute and 40 seconds |
| the database of Pave, in the second in which somebody said yes | 17 seconds | noticed nothing. The yes was kept, and counted once | nobody |
| the platform cluster, with the portal, the sign-in, Pave and all figures | 10 minutes | one of about 645 pages that they opened lacked a part for a moment, and said so. Each payment went through at the first press. A copy of an app died, and a new one was ready after 3 seconds | whoever is on call, after 1 minute and 25 seconds |
| GitHub, for our clusters | 7 minutes | noticed nothing. A copy of an app died, and a new one was ready after 3 seconds | whoever is on call, after 6 and a half minutes |
| our store of images | 4 minutes | noticed nothing. One of two copies of a program died. The other one served, and the new one came 2 and a half minutes after the store was back | whoever is on call, after 1 minute and 18 seconds |
| development and staging | 5 minutes | noticed nothing | nobody. The alarm waits for five minutes without figures |
| the approval machine, where people say yes | 10 minutes | noticed nothing | nobody. The look from GitHub waits for half an hour |

**GitHub was silent, and so was Pave.** It waited for GitHub again and again. `pave app status` gave up after 45 seconds, and nobody could go back a version. An app was stopped with `pave app pause`, but whoever asked for it got no answer. Pave does not wait like that any more. Nobody has cut GitHub off again since then.

**Some figures are gone.** Each cluster kept its figures while the platform cluster was away, and sent them later. But it sent too many at once, and the program that sends them broke off. So about two minutes are missing for production, and six and a half for development and staging. Traces, which show the way of one call, wait for five minutes at most, and about seven minutes of them are gone. None of this is mended on the clusters yet.

**Without the approval machine Pave refuses at once.** Whoever wanted to set a secret in production read "The approval machine does not answer. Platform is on it. Going back still works", and the command for it. That was so after three and a half minutes. In the first seconds Pave did not know it yet. The machine was well nine seconds after its start, by itself, and a yes went through at once.

What stands only in the first table is how it is built. It was not part of this day.

## Who notices

A silent system can't say that it is silent. So the approval machine, which stands apart, looks at the clusters from outside and raises the alarm: [No figures arrive](../alarms/no-figures.md), [Pave is silent](../alarms/pave-is-silent.md).

And who looks at the approval machine? A small program on GitHub. The machine leaves a sign there every ten minutes, and the program raises the alarm when the sign is older than half an hour: [Nobody looks from outside](../alarms/nobody-looks.md). Pave starts this program once an hour. GitHub's own timer should do it four times an hour, and has not started one of our programs yet. So while Pave is silent too, nobody can count on this look today.

## In the demo

All parts stand on one computer, so they can also go down together. At work each of them has a place of its own.
