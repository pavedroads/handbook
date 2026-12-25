---
kind: understand
says: "api, web, worker and job. Everything else is custom, and leaves the path."
owner: platform
look-again: 2027-12-24
needs: [custom]
---

# Four types

## What we do

A component is an `api`, a `web` page, a `worker` or a `job`. Whatever fits none of them is `custom`, and leaves the path.

## Why

One question finds the type: who starts the work? Another program, a person in a browser, a message, or the clock. From the answer we know how to start it, how to watch it and how to bring in a new version. Four is few enough to know by heart.

## What else we looked at

- **A type for each language.** The language changes nothing about how a part is run.
- **A cron job as a type of its own.** It is a job with a time.
- **One type for everything, with many switches.** Then every team has to know all the switches, and we could promise nothing.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When several teams have `custom` components for the same reason. That reason is then the fifth type.
