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
| **GitHub** | run | wait | works with `pave` | wait |
| **Pave** | run | wait. One that is on its way goes on | by hand, whoever is on call | wait, or [go back by hand](../do/go-back-by-hand.md) |
| **Platform cluster** | run | wait | by hand | as above |
| **Approval machine** | run | wait, because nobody can say yes | works with `pave` | wait |
| **Figures** | run | wait, and a release on its way goes back | works | call Platform |
| **Our store of images** | run, but no new copy starts | wait | nobody has tried it | call Platform |
| **Development and staging** | run in production | wait, because a version has to be healthy in staging first | nobody has tried it | wait |
| **Porthos**, our scanner | run | two named people sign in its place | works | nothing |
| **Internet** | run, but partners are out of reach | wait | by hand | wait |
| **One of the two machines of production** | wait when their data is on that one, and after six minutes the other one may get too full. [See below](#one-machine-of-production) | wait | nobody has tried it | call Platform |
| **Production cluster** | **down** | wait | does not help | the steps of Platform |

## Why it is like this

**What runs keeps what it needs beside it.** Images, signatures and the keys to check them lie in our own store next to the clusters. A program that starts again at night asks nobody outside.

**A date is checked when a person decides, never when a machine starts.** So nothing stops at midnight because a paper has run out.

**Going back needs less than going forward.** The version that ran an hour ago has its yes already.

## What we have seen

On 25 December 2026 we stopped parts of the platform on purpose, one after the other. Meanwhile a made-up café took a payment every second. Its customers were programs of ours. Seven times they noticed next to nothing. The eighth time nobody could finish a payment for ten minutes.

| Stopped | For | Customers | Who was told |
|---|---|---|---|
| Pave | 10 minutes | noticed nothing. A release went on by itself, from 10% to 50% of the calls | whoever is on call, after 1 minute and 40 seconds |
| the database of Pave, in the second in which somebody said yes | 17 seconds | noticed nothing. The yes was kept, and counted once | nobody |
| the platform cluster, with the portal, the sign-in, Pave and all figures | 10 minutes | one of about 645 pages that they opened lacked a part for a moment, and said so. Each payment went through at the first press. A copy of an app died, and a new one was ready after 3 seconds | whoever is on call, after 1 minute and 25 seconds |
| GitHub, for our clusters | 7 minutes | noticed nothing. A copy of an app died, and a new one was ready after 3 seconds | whoever is on call, after 6 and a half minutes |
| our store of images | 4 minutes | noticed nothing. One of two copies of a program died. The other one served, and the new one came 2 and a half minutes after the store was back | whoever is on call, after 1 minute and 18 seconds |
| development and staging | 5 minutes | noticed nothing | nobody. The alarm waits for five minutes without figures |
| the approval machine, where people say yes | 10 minutes | noticed nothing | nobody. The look from GitHub waits for half an hour |
| [one of the two machines of production](#one-machine-of-production) | 8 minutes | could not finish a payment for 10 minutes. No payment was lost, and none was taken twice | whoever is on call, after 6 minutes and 48 seconds |

**GitHub was silent, and so was Pave.** It waited for GitHub again and again. `pave app status` gave up after 45 seconds, and nobody could go back a version. An app was stopped with `pave app pause`, but whoever asked for it got no answer. Pave does not wait like that any more. We cut GitHub off again later that morning, for 28 seconds: `pave app status` and the plan for going back came within half a second. Nobody has really gone back a version in such a moment.

**Some figures are gone.** Each cluster kept its figures while the platform cluster was away, and sent them later. But it sent too many at once, and the program that sends them broke off. So about two minutes are missing for production, and six and a half for development and staging. That program sends less at once now. We tried it on one computer, and not yet with the whole platform away. Traces, which show the way of one call, wait for five minutes at most, and about seven minutes of them are gone. That is not mended yet.

**Without the approval machine Pave refuses at once.** Whoever wanted to set a secret in production read "The approval machine does not answer. Platform is on it. Going back still works", and the command for it. That was so after three and a half minutes. In the first seconds Pave did not know it yet. The machine was well nine seconds after its start, by itself, and a yes went through at once.

### One machine of production

We switched one of the two off, like a computer whose plug is pulled. Each app has copies on both.

| Time since then | What we saw |
|---|---|
| the first 52 seconds | most calls failed, because half of them still went to the dead machine |
| up to 8 minutes | every call went to the living machine. But the data of the café app and the pretend bank of the cards had stood on the dead one. So the café read "That did not work" on its own pages, and no payment came to its end. Its customers read: "The bank of this card has not answered yet. Please wait, and do not pay a second time" |
| 6 minutes and 48 seconds | an issue called whoever is on call: no figures arrived from production |
| 8 to 10 minutes | almost nothing answered. Kubernetes had moved the programs of the dead machine to the living one, and believed that there was more room than there is. By then the dead one was starting again |
| 10 minutes | the payments that had waited were made once, or refused once |
| 12 minutes and 22 seconds | payments, pages and refunds were well again |

103 customers gave up while they waited. 101 of their payments were still made or refused, each of them once. Two never arrived, so nothing was taken. Afterwards 3,627 payments stood in the café's own list, and none of them twice.

**Not mended yet:** the living machine has no room for the programs of the other one. So a dead one has to be back within five minutes. And each database runs on one machine only. Its copies are there to bring it back, and not to go on without it.

### Everything off, and on again

Later that morning the machine that carries all three clusters went off and on five times. A program played a customer and pressed "pay" every second meanwhile. The book has 2,635 of these payments, and each one was taken exactly once.

- At a restart nobody could pay for three and a half minutes. Whoever had pressed "pay" waited, pressed again and paid once.
- After the second start every program was ready within five minutes, and nobody had helped. After the first one three programs that send figures did not come back by themselves. That is mended. After the last one the second copy of one program came 13 minutes late, and the first copy served meanwhile.
- Somebody had said yes one second before the first stop. After the start their secret was in its place.
- The approval machine was restarted too. Its page was away for 12 seconds.

The computer that carries both machines has not been restarted yet with all of this on it.

What stands only in the first table is how it is built. It was not part of this day.

## Who notices

A silent system can't say that it is silent. So the approval machine, which stands apart, looks at the clusters from outside and raises the alarm: [No figures arrive](../alarms/no-figures.md), [Pave is silent](../alarms/pave-is-silent.md).

And who looks at the approval machine? A small program on GitHub. The machine leaves a sign there every ten minutes, and the program raises the alarm when the sign is older than half an hour: [Nobody looks from outside](../alarms/nobody-looks.md). Pave starts this program once an hour. GitHub's own timer should do it four times an hour, but it comes hours late or not at all. So while Pave is silent too, nobody can count on this look today.

## In the demo

All parts stand on one computer, so they can also go down together. At work each of them has a place of its own.
