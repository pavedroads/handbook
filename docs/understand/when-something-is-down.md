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
| **Porthos** | run | two named people sign in its place | works | nothing |
| **Internet** | run, but partners are out of reach | wait | by hand | wait |
| **Production cluster** | **down** | wait | does not help | the steps of Platform |

## Why it is like this

**What runs keeps what it needs beside it.** Images, signatures and the keys to check them lie in our own store next to the clusters. A program that starts again at night asks nobody outside.

**A date is checked when a person decides, never when a machine starts.** So nothing stops at midnight because a paper has run out.

**Going back needs less than going forward.** The version that ran an hour ago has its yes already.

## Who notices

A silent system can't say that it is silent. So the approval machine, which stands apart, looks at the clusters from outside and raises the alarm: [No figures arrive](../alarms/no-figures.md), [Pave is silent](../alarms/pave-is-silent.md).

And who looks at the approval machine? A small program on GitHub. The machine leaves a sign there every ten minutes, and the program raises the alarm when the sign is older than half an hour: [Nobody looks from outside](../alarms/nobody-looks.md). Pave starts this program once an hour. GitHub's own timer should do it four times an hour, and has not started one of our programs yet. So while Pave is silent too, nobody can count on this look today.

## In the demo

All parts stand on one computer, so they can also go down together. At work each of them has a place of its own.
