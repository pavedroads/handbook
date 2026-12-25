---
kind: do
says: Something that starts by the clock did not end well, or did not start.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: a timed run is missing

**It says:** "The timed run people.yml ended as "failure" at 05:22." Or: "The run people of org has no good end."

Nobody is woken for this. The first one calls Platform in working hours. The second one is an issue in `platform-clusters`, after two hours without a good end.

## Do this first

1. Open the last run. In the repository, choose Actions, and then the file that the alarm names.
2. It is red: read its last lines. They name what it could not do, and often who has to do it by hand.
3. There is no run at all: is Pave well? Pave starts each of them. See [Pave is silent](pave-is-silent.md). GitHub's own timer is the second way in, and nobody can count on it: on 25 December 2026 it started one run of ours seven hours late, and most of them not at all.
4. Mend it, and start it again. A run that was missed does no harm: the next one compares everything.

## Which runs there are

| When, in London | What | Where |
|---|---|---|
| every hour | people, teams and repositories | `people.yml` in `org` |
| every hour | GitHub's settings | `settings.yml` in `org` |
| every hour | does anybody look from outside? | `nobody-looks.yml` in `security-guardrails` |
| every hour, 17 minutes past | two things that the last check in production has to refuse | `last-check-test`, in the cluster |
| 02:00 | our run records against their copy outside | inside Pave |
| 03:00 | our copies of the images of others, when one is missing | `copy.yml` in `platform-images` |
| 04:00 | this handbook is built again, and each page and link is asked for | `site.yml` in `handbook` |
| 05:00 | Porthos, our scanner, looks at our images that run | `look.yml` in `security-scanning` |
| 08:00 | what ends soon, such as an exception or a guest | inside Pave |
| Mondays, 04:00 | the tasks that we try our agents with | `tests.yml` in `platform-agents` |

Nobody has tried the last check for two hours? Then Security is called. Platform looks first: `kubectl --context k3d-production -n look-door get jobs`.

Walking [each golden path](../paths/index.md) does not start by itself yet. Somebody does it by hand.
