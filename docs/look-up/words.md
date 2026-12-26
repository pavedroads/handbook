---
kind: look-up
says: One word for one thing. What we say, what we mean, and what we do not say.
owner: platform
look-again: 2027-06-25
needs: [signatures, yes-page]
---

# Our words

We use one word for one thing. If two words mean the same, a new colleague looks for a difference that is not there.

| We say | We mean | We don't say |
|---|---|---|
| **app** | what a team builds and answers for. One [repository](https://pavedroads.github.io/handbook/look-up/repositories/#how-they-are-called), one file `app.yaml` | service, system, project |
| **component** | a part of an app that runs: an api, a web page, a worker, a job | microservice |
| **resource** | what an app keeps: a database, a topic, files | dependency |
| **environment** | development, staging or production | stage, account, zone |
| **cell** | one app in one environment, with walls around it | namespace |
| **path** | the ready-made, safe way to do something, with a promise | template, pipeline |
| **archetype** | what a new app of one type is made from: its starter code, and the [type](https://pavedroads.github.io/handbook/look-up/types/) behind it | blueprint, boilerplate |
| **rule** | something that nobody goes around, with the reason. SEC-01 to SEC-10 | policy, control |
| **exception** | more time with one rule, for one app, 30 days at most | waiver |
| **change** | a pull request, or what is in it | |
| **release** | a version that goes to production, and its way there | deployment |
| **promote** | ask for production | deploy, ship to prod |
| **go back** | take the calls back to a version that ran healthy | revert, for a running version |
| **yes** | what a second person gives on our own page, with their key | sign-off |
| **permit** | the signature behind a yes. Production starts nothing without it | |
| **build record** | the signature that says who built an image, and from what | provenance, attestation |
| **parts list** | everything that is inside an image | SBOM |
| **run record** | who asked, who agreed, what came out. Its number begins with `R-` | audit log |
| **ready** | it runs, it is healthy and it can be used. "Accepted" is not ready | deployed |
| **alarm** | something that calls a person | alert |
| **buddy team** | reads your changes, and steps in when nobody of you is there | |
| **partner** | another company that we call, or that calls us | third party, vendor |
| **agent** | a program that decides its next step with a language model | bot, for a simple program |

## Programs with a name

| Name | What it is |
|---|---|
| **Pave** | the program behind the command `pave` and the portal. It asks for you, and waits for you. Its code lies in [platform-cli](https://github.com/pavedroads/platform-cli) |
| **Porthos** | our scanner. It looks for flaws in our images, those that run and those that will, and says which one breaks a rule |
| **OpenRiti** | the engine below Pave. It turns descriptions into running programs. Not made by us |
| **Kubernetes, Flux, Kyverno, Cilium** | parts below the engine. You can work here for years without them |
