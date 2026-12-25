---
kind: do
says: Every way in and out is closed until a line in app.yaml opens it. How to open one.
owner: security
look-again: 2027-03-25
needs: [walls, partners, more-alarms]
---

# SEC-06: closed, unless a line opens it

<!-- facts: security-guardrails/rules/sec-06.yaml -->

## Why

A break-in into one app should end in that app. Whoever sits in `refunds` reaches only what its file names, and can't even look up another name.

## When it says no

You read "blocked" in the logs, or "is not open to" at your desk.

| You want to | The line | Who agrees |
|---|---|---|
| be called by another app | `openTo` | somebody else in your team |
| call another app | `calls` | somebody else in your team, after the other app has opened |
| be reached from the internet | `openTo: [public]` | Security, for that line |
| call another company | `calls: [partner/bank]` | Security, [after you asked](../paths/connect-a-partner.md) |
| reach your own database | `uses` | somebody else in your team |

[Call another app](../do/call-another-app.md) shows both files.

## "I only want to download something at the start"

Then it belongs into the build. What a program needs is in its image, so it also starts when the internet is gone.

## Many blocked calls

If one app knocks on many closed doors, its team and Security are called. It may be a wrong setting, or somebody who looks around. See [Many blocked calls](../alarms/many-blocked-calls.md).
