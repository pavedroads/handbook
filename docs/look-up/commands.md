---
kind: look-up
says: Every command of pave, what it does and what it needs.
owner: platform
look-again: 2027-03-25
needs: [command]
---

# Every command

A command reads `pave <thing> <what to do> <name>`. `pave --help` shows what your role can do.

## You

| Command | It does |
|---|---|
| `pave login` | signs you in for the day |
| `pave whoami` | shows your name, your team, your role and until when you are signed in |
| `pave doctor` | looks at your laptop and says what is missing. It changes nothing |
| `pave todo` | lists everything that waits for you |
| `pave why refunds/db` | says who asked for this, when, and who agreed |

## Your app

| Command | It does |
|---|---|
| `pave app create refunds --type api` | makes the app, with repository, pipeline, owner and first version |
| `pave app add db --type database` | adds a component or a resource to `app.yaml` |
| `pave app run` | starts the app on your laptop |
| `pave app check` | runs the checks of the pull request at your desk |
| `pave app list` | shows every app, its team and what it costs |
| `pave app status refunds` | says where each version runs, and what it waits for |
| `pave app logs refunds --env staging` | shows the lines of the app, without private data |
| `pave app open refunds` | opens the app, or its page in the portal |
| `pave app pause refunds --reason "..."` | stops the app or one component. Data stays |
| `pave app resume refunds --reason "..."` | starts it again |
| `pave app start payouts/payout-file --reason "..."` | runs a job once |
| `pave app move reports --team checkout` | gives the app to another team |
| `pave app retire fees` | ends the app for good |

## A new version

| Command | It does |
|---|---|
| `pave release promote refunds` | asks for production |
| `pave release status refunds` | shows how many calls the new version gets, and what it waits for |
| `pave release list refunds` | shows the versions, and what became of each |
| `pave release rollback refunds --reason "..."` | goes back to the version before |

## A yes, more time, a way out

| Command | It does |
|---|---|
| `pave approve R-1077` | opens the page where you say yes with your key |
| `pave refuse R-1077 --reason "..."` | says no |
| `pave partner request identity-check --app merchant-app` | asks to connect another company |
| `pave exception request SEC-04 --app payouts` | asks for more time with a rule |
| `pave access request refunds --reason "..."` | asks for a look inside production |

## Secrets

| Command | It does |
|---|---|
| `pave secret set refunds/CARD_PROCESSOR_KEY --env staging` | sets a value. You type it, and nobody sees it |
| `pave secret list refunds` | shows the names, and where a value is set. Never the value |

## Teams

| Command | It does |
|---|---|
| `pave team create merchants --buddy checkout` | starts a team |
| `pave team add checkout a-real-account --role engineer` | asks to let somebody in |
| `pave team move leila-haddad --to settlement` | moves somebody to another team |
| `pave team remove checkout owen-price` | lets somebody go |
| `pave team status checkout` | shows who is in, and who has not accepted yet |
| `pave team open checkout` | opens the board and the wiki |
| `pave team retire merchants` | ends a team. Its apps need another owner first |

## Agents

| Command | It does |
|---|---|
| `pave agent list` | shows every agent, its level and who answers for it |
| `pave agent pause upkeep` | stops an agent at once |
| `pave agent resume upkeep` | lets it go on |

## Everywhere the same

Every command that changes something knows these four:

| Flag | It does |
|---|---|
| `--plan` | shows what would happen, and does nothing |
| `--wait` | comes back when it is ready |
| `--json` | answers for a script, and asks no question |
| `--reason "..."` | writes down why. Some commands insist on it |

Every end has an exit code that says whose turn it is: [When Pave says no](../no/index.md).
