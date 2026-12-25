---
kind: look-up
says: All roles in one table. Every right follows from one line in a team file.
owner: security
look-again: 2027-03-25
needs: [people, yes-page, release, rollback, stop, retire, logs, look-inside]
---

# Who can do what

Your role stands in one line of your team's file, in [org](https://github.com/pavedroads/org). Every right follows from it. On GitHub, a right that somebody gives by hand is gone within the hour.

| | Engineer | Approver | Product | On call |
|---|---|---|---|---|
| Write code, cards and wiki pages of the team | yes | yes | cards and pages | |
| Start an app | yes | yes | | |
| Read somebody else's change | yes | yes | | |
| Ask for production | yes | yes | | |
| Put it live | | yes | | |
| Go back a version, pause an app | yes | yes | | every app |
| Read the logs of an app of the team | yes | yes | | every app |
| Set a secret in staging | yes | yes | | |
| Set a secret in production | with a second person | with a second person | | |
| Look inside production, for 60 minutes | with a second person | with a second person | | with a second person |
| Add a person, or make somebody an approver | | asks, Security agrees | | |
| End an app or a database | with an approver | with a second person | | |

"The team" is your own team. Your buddy team may read your changes at any time. It says yes in your place only when none of your approvers is there.

"On call" is the first of the two names of this week. The second one has no more rights than on any other day.

One list is still written by hand: which team reads which app on OpenRiti's own pages. An app that changes its team needs a new line there.

## Two roles that exist once

- `platform`, in the team Platform, and `security`, in the team Security. Inside their own team both count as approver.
- Security alone, and at once, may put anybody out, pause any app and block an image. It is on the record, and needs a reason.
- Security decides about partners, exceptions and doors to the outside.

## What nobody can do alone

- say yes to a change that they wrote themselves
- give themselves a right
- put something live, change a rule, or open a door to the outside
- change or delete a run record. That one nobody can do at all

[Two people are enough](../understand/two-people.md) gives the reasons.
