---
kind: do
says: Programs run as a user without rights, on a disk they cannot write. What to change.
owner: security
look-again: 2027-03-25
needs: [signatures, partners]
---

# SEC-07: no root, no extra powers

<!-- facts: security-guardrails/rules/sec-07.yaml -->

## Why

A program that runs as root can do more harm when somebody breaks in. None of ours needs it.

Every program runs as user 65532, can't write to its own disk except below `/tmp`, and gets no extra rights from the system.

## When it says no

| You read | What to do |
|---|---|
| "starts as root" | Take `USER root` out. Our bases have the right user already |
| "can't write to /app/..." | Write to `/tmp`, or use a database or `files` for what has to stay |
| "port 80" | Listen on 8080. The address outside does not change |
| "wants the right NET_ADMIN" or another one | Tell Platform what the program does with it. In nearly every case it works without |

## You use a program that insists

Then it is of type `custom`, and it may still not run as root. Nobody can choose this type yet. [Ask for more time](../do/ask-for-more-time.md) if its maker is working on it.
