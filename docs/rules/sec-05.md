---
kind: do
says: Data and secrets of production stay in production. What to do when a file crosses the line.
owner: security
look-again: 2027-03-25
needs: [signatures, look-inside]
---

# SEC-05: production kept apart from the rest

<!-- facts: security-guardrails/rules/sec-05.yaml -->

## Why

People try things out in development. That is what it is for. So nothing there may reach the data of a customer.

Production has its own cluster, its own secrets and its own databases. Test data is made up, never copied.

## When it says no

- **A setting names an address of production in another environment.** Take it out. Pave gives each environment its own addresses.
- **You want real data to find a mistake.** You can't copy it. [Look inside production](../do/look-inside-production.md) for one hour, with a second person, or make test data that shows the same mistake. The second way helps the next person too.
- **A test calls production.** Point it at staging. `PAYMENTS_URL` and the like are set for you.
