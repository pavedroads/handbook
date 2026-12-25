---
kind: do
says: Something that runs every hour or every night did not end well.
owner: platform
look-again: 2027-03-25
needs: [alarms, more-alarms]
---

# Alarm: a timed run is missing

**It says:** "The hourly check of org has no good end since 14:00."

Nobody is woken for this. It calls Platform in working hours, after two missed runs.

## Do this first

1. Open the last run. The issue links to it.
2. It is red: read the first red line. It names what it could not do.
3. There is no run at all: is Pave well? It starts them. See [Pave is silent](pave-is-silent.md). GitHub's own timer is the second way in, and it can be hours late.
4. Mend it, and start it again. A run that was missed does no harm: the next one compares everything.

## Which runs there are

| When | What |
|---|---|
| every hour | people and repositories, GitHub's settings, the test of the last check |
| every night | the golden paths, the examples in this handbook, the comparison of the records |
| every day | the look of Porthos at everything of ours that runs, days that end |
