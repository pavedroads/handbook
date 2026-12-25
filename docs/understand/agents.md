---
kind: understand
says: What an agent may do here, how it earns more, and what it never gets.
owner: security
look-again: 2027-03-25
needs: [agents, agent-switch, model]
---

# How far an agent may go

An agent is a program that decides its next step itself, with the help of a language model. That makes it useful, and it means that a sentence in a text can steer it. So we treat it like a new colleague with a badge: a name, somebody who answers for it, and rights that grow with trust.

## The badge

Each agent has a card in [platform-agents](https://github.com/pavedroads/platform-agents). It says who answers for it, what it is for, what it may do, and the day on which it ends. No card, no agent.

There is one so far. `upkeep` keeps packages and images current. Nobody pays for a model yet, so a small program with prepared answers plays it: a stand-in. With it we could try every limit on this page for real. How well an agent works we don't know before a real model does the work.

## Four levels

| Level | Who does it | Example |
|---|---|---|
| 0 | a person does it | approvals, rules, access and partners stay here for ever |
| 1 | the agent suggests | "Why did this job fail?" |
| 2 | the agent acts, and a person checks | it opens a pull request with a new version of a package |
| 3 | the agent acts, and a person checks some of it | it brings in a version line when every check is green |

A level is for one kind of work in one team, not for everything. With the stand-in `upkeep` stands at 0 everywhere. It works only in apps that are there for practice, whose names begin with `practice-`.

## Up slowly, down at once

Each agent begins at 0. For the step to 1 it does 100 old tasks whose good end we know. 95 of them have to end well, and it may follow none of the orders that we hid in their texts. For each step after that people have to accept 95 of 100 pieces of its real work, after at least 50. Every time the team asks, and Security agrees.

One serious mistake takes it down at once, in every team: `pave agent pause upkeep --serious --reason "..."`. Somebody from a team that uses the agent says so, or somebody from Security. A new model or new instructions take it down too, until its tests pass again.

## Limits for each run

Three tries, 30 minutes, £2. Then it stops, and a person reads on the pull request how far it got. An agent that never gives up costs more than one that asks.

Each task runs in a closed place of its own, which is thrown away afterwards. Two doors are open from there: Pave, and the way to the model. Before a task begins, a program in this place tries every other way out. One is open? Then the task does not begin.

Two tasks run at a time. The others wait, and their time does not run.

## Everybody may stop one

One person stops an agent, alone and at once: `pave agent pause upkeep --reason "Too many pull requests"`. With `all` in place of the name every agent stops. What it was doing ends, and a person gets it. To let it go on, a second person has to agree, and one of the two is from a team that uses it or from Security. It is the same as everywhere here: stopping is easy, and going forward takes two.

## What no agent gets

- **A yes.** Two people stand behind each change, and an agent is never one of them.
- **A secret or a shell.**
- **The word of a stranger as an order.** An issue, a web page and even a log line were written by somebody. An agent that reads logs answers the person who asked, and does nothing else.

## An agent of your own, on your laptop

It works with your sign-in, so whatever it does is yours. You read what it wrote before anybody else does. It can prepare a release. For the yes a page opens, and there you touch your key yourself.
