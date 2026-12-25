---
kind: do
says: Every special right has an end. How long each one lasts, and how to get more time.
owner: security
look-again: 2027-03-25
needs: [look-inside, partners, people, agents, test-copy]
---

# SEC-09: special access ends by itself

<!-- facts: security-guardrails/rules/sec-09.yaml -->

## Why

People forget to take rights away. So every right that is not for every day has an end, and nobody has to remember it.

| What | It ends after |
|---|---|
| a look inside production | 60 minutes |
| an exception from a rule | 30 days at most |
| a guest, such as an auditor | 30 days at most |
| a partner | one year at most |
| a test copy of a pull request | 7 days, or with the merge |
| an agent | the day on its card |

## When it says no

- **"30 days at most":** choose an earlier day. You can ask again before it ends, and then somebody looks again.
- **"The partner ended yesterday":** what runs keeps running, but nothing new ships. [Ask for the partner](../paths/connect-a-partner.md) once more.
- **Your hour is over and you are not done:** ask for another one. A second person says yes again.
