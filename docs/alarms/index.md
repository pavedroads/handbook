---
kind: do
says: Every alarm, whom it calls, and what to do first.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# When it rings

An alarm opens one issue with the label `alarm`. It says what fails, since when, and what was released last. It names whoever is on call, as [the rota](https://github.com/pavedroads/org/blob/main/rota.yaml) says. `refunds-api` in its title is the component `api` of the app `refunds`.

Where is it? For an app, in the repository of that app. For the platform, in `platform-clusters`. For a timed run, in the repository with that run. [One list](https://github.com/search?q=org%3Apavedroads+is%3Aissue+label%3Aalarm&type=issues) has all of them.

An alarm does nothing more than that. No phone rings, and nobody is woken: everybody on call is invented today, and has no account at GitHub.

You are on call for the first time? Read [You are on call](../do/be-on-call.md) before your week begins.

## An app is not well

| Alarm | It rings when |
|---|---|
| [Calls fail](calls-fail.md) | more calls fail than the goal of the app allows |
| [Calls are slow](calls-are-slow.md) | calls take longer than the app promises |
| [No copy is ready](no-copy-ready.md) | nothing answers any more |
| [The page does not open](page-does-not-open.md) | a page can't be reached from outside |
| [A message waits](message-waits.md) | the oldest message of a worker waits longer than its goal |
| [A job did not end well](job-did-not-end.md) | a job has no good end by its time |

## The platform is not well

| Alarm | It rings when |
|---|---|
| [No figures arrive](no-figures.md) | a cluster has sent nothing for five minutes |
| [Pave is silent](pave-is-silent.md) | Pave has not worked for some minutes |
| [Nobody looks from outside](nobody-looks.md) | the machine that sends all alarms has given no sign for half an hour |
| [A timed run is missing](timed-run-missing.md) | something that starts by the clock did not end well, or did not start |
| [The copies of a database stopped](copies-stopped.md) | a change has waited in a database for 15 minutes, or there is no whole copy of the last 26 hours |

## Somebody may be where they should not be

| Alarm | It rings when |
|---|---|
| [A start without a permit worked](start-without-permit-worked.md) | the hourly test got something started that should have been refused |
| [Many blocked calls](many-blocked-calls.md) | one app knocks on many closed doors |
| [A blocked image still runs](blocked-image-runs.md) | a program runs on with an image that Security blocked |
| [The list of blocked images can't be read](blocked-list-not-read.md) | a new block does not reach a cluster, or a line is gone |
| [A commit came past us](commit-came-past-us.md) | `main` of `org`, `security-guardrails` or `platform-deployments` holds something that nobody agreed to |
| [A strong account was used](strong-account-used.md) | somebody signed in with an emergency account |

In public these alarms say only where to look. The rest stands behind our sign-in, because strangers read our issues too.

## Good to know

- Critical apps open an issue day and night, standard ones in working hours. Low ones wait on the morning list. Development and staging open none.
- The same trouble opens no second issue. A program without a copy and its page that does not open are one. No alarm knows our partners yet: when a bank is down, each app that needs it rings by itself.
- An issue closes by itself five minutes after the trouble is over, and says how long it took. You close nothing by hand.
- The trouble comes back within a day? Then the same issue opens again. A program that falls over all night is one issue, not ten.
