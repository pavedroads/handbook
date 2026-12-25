---
kind: do
says: A cluster has sent nothing for five minutes. The apps may be well, but nobody can see them.
owner: platform
look-again: 2027-03-25
needs: [alarms]
---

# Alarm: no figures arrive

**It says:** "No figures arrive from production: the sign that rings all the time is missing. Until they do, the other alarms there are blind."

This silence is an alarm because every other alarm comes from figures. While they are missing, nothing else can ring.

## Do this first

1. Open two or three apps in your browser. Do they answer?
2. **They answer:** the apps are well, and only our eyes are closed. Call Platform. Nothing goes live until the figures are back, and a release on its way goes back by itself.
3. **They don't answer:** the cluster is down. Call Platform and Security. The steps stand in Platform's own documents.

## For Platform

The way of a figure is: cluster, door, `metrics.pavedroads.localhost`, Prometheus of the platform cluster. Look at the first part that is silent. Each cluster keeps its figures for two hours and sends them later, so a short hole fills itself. Not always the whole of it: [after ten minutes without the platform cluster](../understand/when-something-is-down.md#what-we-have-seen) some minutes stayed empty.
