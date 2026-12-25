---
kind: understand
says: Three clusters, and one machine that says yes. What each one does, and why they are apart.
owner: platform
look-again: 2027-03-25
needs: [signatures, yes-page, portal]
---

# How it is built

A team sees one file, `app.yaml`, and one command, `pave`. Behind them stand three clusters and one small machine.

![GitHub holds code and lists. The platform cluster runs Pave, the sign-in, the portal and OpenRiti. Two more clusters run the apps. The approval machine stands apart and signs each yes.](../drawings/clusters.svg){ .wide }

## Who does what

| Part | What it does | What it can't do |
|---|---|---|
| **GitHub** | holds the code, the lists of people and the wishes for each environment | reach any of our machines |
| **Platform cluster** | runs Pave, the sign-in, the portal and the engine [OpenRiti](https://openriti.dev) | read a secret or a log line of production |
| **Non-production cluster** | runs apps in development and staging | reach production |
| **Production cluster** | runs what customers use, and checks every image at its start | start anything without a permit |
| **Approval machine** | shows you what will change, takes your yes, and signs it | change anything itself |

## Why the clusters are apart

A mistake in development must not reach a customer. That is easy to promise, and hard to keep when both run on the same machines. So production has its own.

The platform cluster stands apart from both, because it is ours and it changes often. If it is down, every app still runs.

## Why the yes has a machine of its own

Whoever breaks into Pave can ask for anything. They can't say yes, because the key that signs a yes is not there. It lies on the approval machine, which Security owns, and which nobody can call except to open its page.

So there are [two locks](security-in-one-page.md#two-locks-on-production), and no single place opens both.

## Nothing comes in

No cluster has an open door for GitHub, for Pave or for us. Each one asks: "Is there something new for me?" A door that is not there can't be left open.

## From a wish to a running program

1. A pull request changes a file. That is a wish.
2. Pave turns the wish of a team into the full description for one environment, and puts it into the repository [platform-deployments](https://github.com/pavedroads/platform-deployments).
3. A program in the cluster, Flux, reads that repository and hands the description to OpenRiti.
4. OpenRiti makes everything that Kubernetes needs: the program, its address, its walls, its database.

Every step leaves something that you can read. Nobody has to guess what runs.

## In the demo

All of this stands on one computer: two virtual machines, one with the three clusters and one for the yes. It is small on purpose, so that you can start it yourself. [platform-clusters](https://github.com/pavedroads/platform-clusters) says how.
