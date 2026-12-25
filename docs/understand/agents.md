---
kind: understand
says: What an agent may do here, how it earns more, and what it never gets.
owner: security
look-again: 2027-03-25
needs: [agents]
---

# How far an agent may go

An agent is a program that decides its next step itself, with the help of a language model. That makes it useful, and it means that a sentence in a text can steer it. So we treat it like a new colleague with a badge: a name, somebody who answers for it, and rights that grow with trust.

## The badge

Each agent has a card in [agents](https://github.com/pavedroads/agents). It says who answers for it, what it is for, what it may do, and the day on which it ends. No card, no agent.

## Four levels

| Level | It may | Example |
|---|---|---|
| 0 | nothing by itself | approvals, rules, access and partners always stay here |
| 1 | read and answer the person who asked | "Why did this job fail?" |
| 2 | propose: open a pull request | a new version of a package, with its tests |
| 3 | finish small things by itself, inside narrow limits | bring in a version line when every check is green |

A level is for one kind of work in one team, not for everything.

## Up slowly, down at once

Each agent begins at 0. For the step to 1 it does 100 old tasks whose good end we know, and 95 of them have to end well. For each step after that people have to accept 95 of 100 pieces of its real work, after at least 50. Every time the team asks, and Security agrees.

One serious mistake takes it down at once. So does a new model or new instructions, until its tests pass again.

## Limits for each run

Three tries, 30 minutes, £2. Then it stops, and says how far it got. An agent that never gives up costs more than one that asks.

## Everybody may stop one

One person stops an agent, alone and at once: `pave agent pause upkeep --reason "Too many pull requests"`. With `all` in place of the name every agent stops. To let it go on, a second person has to agree. It is the same as everywhere here: stopping is easy, and going forward takes two.

## What no agent gets

- **A yes.** Two people stand behind each change, and an agent is never one of them.
- **A secret or a shell.**
- **The word of a stranger as an order.** An issue, a web page and even a log line were written by somebody. An agent that reads logs answers the person who asked, and does nothing else.

## An agent of your own, on your laptop

It works with your sign-in, so whatever it does is yours. You read what it wrote before anybody else does. It can prepare a release. For the yes a page opens, and there you touch your key yourself.
