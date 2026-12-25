---
kind: understand
says: A new version gets a few calls first. What it has to prove before it gets more, and what brings it back.
owner: platform
look-again: 2027-03-25
needs: [steps]
---

# How a new version takes over

No test knows what your customers do. So a new version meets a few of them first.

![The new version gets 10% of the calls, then 50%, then all. Each step takes ten minutes and 200 calls. If it does worse than the old one, every call goes back.](../drawings/takes-over.svg){ .wide }

## Step by step

1. The new version starts beside the old one, and gets no calls yet.
2. It gets **10%** of the calls, for ten minutes and at least 200 calls.
3. It gets **50%**, on the same terms.
4. It gets **all** of them. The old version stays, asleep, for 30 minutes more.
5. If those are healthy too, the release says `Latest`, and the old version goes.

## What it has to prove

We compare the new version with the old one in the same minutes, never with a number from last week. Then a slow bank makes both slow, and nobody is blamed.

It goes back when more of its calls fail, or when it is clearly slower. All calls return to the old version at once. That takes no yes, and wakes nobody. The team reads about it in the morning.

## What it looked like

On 25 December 2026 we put a mistake into a version of `refunds` on purpose. Its tests were green, and it was healthy in staging. In production it got a tenth of the calls. Our customers there are programs, and some of them waited for an answer that did not come.

After 2 minutes and 34 seconds 3 of its 59 calls had failed, and none of the 456 to the old version. So every call went back. Nobody pressed anything, and three seconds later the team could read why. [The release](https://github.com/pavedroads/product-api-refunds/releases/tag/v1.2.0) still says what became of it.

## What it can't notice

- **A wrong amount.** If a payment is booked twice, no call fails. Only a test, a reader or the daily look at the books finds that. This is why somebody still reads each change.
- **A very quiet app.** Each step needs 200 calls to the new version. In the first one it gets only a tenth of them. So below 200 calls a minute that step takes longer, and with 50 a minute it takes about 40 minutes. After a day an approver is asked whether to go on.

## Two versions at the same time

**The same person meets both**, one call here and the next one there. So a new page, or a new address of an API, goes out first. The button or the call that leads to it follows one version later. Otherwise people press the new button, land on the old version and read "not found". Pave does not count that as a failure, so nothing goes back.

**Both use the same tables.** A step that changes a table only ever adds. What nobody uses any more is taken away in a later version. That is also why [going back](../do/go-back-a-version.md) works: the old version still finds everything that it knows.

## Other kinds

- **A worker** starts one new copy beside the old ones. If it does as well as they do, the rest follow.
- **A job** runs twice outside production before. The second run must change nothing.
- **A first version** has nothing to compare with. It stays closed for ten healthy minutes.
