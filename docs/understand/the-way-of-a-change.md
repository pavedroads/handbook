---
kind: understand
says: What happens to a change from your laptop to a customer, and who looks at it on the way.
owner: platform
look-again: 2027-06-25
needs: [release]
---

# The way of a change

![A change goes from the laptop through a pull request and the shared build into development, then staging, then a yes, then production. A line below shows how it goes back.](../drawings/change.svg){ .wide }

| Step | Who or what looks | How long |
|---|---|---|
| 1. At your desk | `pave app check`: words, doors, secrets | seconds |
| 2. Pull request | your tests, the rules, and a colleague | checks in 10 minutes, a colleague within half a day |
| 3. Build | the shared build makes one image, lists its parts and signs it | 5 minutes |
| 4. Development | does it start, and is it healthy? | minutes |
| 5. Staging | 30 healthy minutes, and Porthos, our scanner, looks for known flaws | 30 minutes |
| 6. The yes | an approver sees every value that will change | as long as they need |
| 7. Production | 10%, 50%, then all calls, compared with the old version | all calls after 20 minutes, done after 50 |

The minutes are goals. What was measured so far stands with [each path](../paths/index.md).

## One image, never two

The image that you saw in staging is the one that goes to production, bit by bit. Nobody builds it again. If production built its own, everything before would have tested something else.

What differs between the places is a few values: how many copies, which address, which secret. The approver sees each of them.

## Why so many small looks

Each look finds what the one before can't see. Your desk finds a wrong word. A colleague finds a wrong idea. Staging finds what only shows after half an hour. Production finds what only customers do. A mistake that is found one step earlier costs far less.

## Why it does not take longer

You wait for two things only: a colleague, and time. Everything else starts by itself. A small change therefore takes less time than a big one, and is easier to read. That is the whole trick of releasing often.
