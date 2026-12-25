---
kind: do
says: The ten rules of Security, where each one is checked, and what to do when it says no.
owner: security
look-again: 2027-03-25
needs: [signatures, partners]
---

# The ten rules

Security writes the rules, Platform builds them in, and teams just use the path. If you accept every default, no rule says no.

| Rule | It says | Exception possible |
|---|---|---|
| [SEC-01](sec-01.md) | Only images that carry our signature | no |
| [SEC-02](sec-02.md) | A list of parts for every image | yes |
| [SEC-03](sec-03.md) | Two people behind every change | no |
| [SEC-04](sec-04.md) | No serious flaw past its limit | yes |
| [SEC-05](sec-05.md) | Production kept apart from the rest | yes |
| [SEC-06](sec-06.md) | Closed, unless a line opens it | yes |
| [SEC-07](sec-07.md) | No root, no extra powers | yes |
| [SEC-08](sec-08.md) | Every decision kept, and never edited | yes |
| [SEC-09](sec-09.md) | Special access ends by itself | yes |
| [SEC-10](sec-10.md) | An approved base, or our own copy | yes |

An exception is for one app and 30 days at most. [Ask for more time](../do/ask-for-more-time.md) says how.

## How a rule changes

A stricter rule warns first. For 30 days at least it only tells each owner what breaks it. From its day on it blocks. If attackers already use the hole, the day comes sooner.

Each rule has a card in [security-guardrails](https://github.com/pavedroads/security-guardrails): why it is there, its limits, and the test that proves it. A decision is a reason. Only a rule can say no.
