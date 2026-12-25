---
kind: look-up
says: Five types for a part that runs, and three for what it keeps.
owner: platform
look-again: 2027-06-25
needs: [create]
---

# Types

A type says what a part of your app is, and the platform then knows how to run it. A type is for good. To change it, add a new part and take the old one out.

## Parts that run

Ask: who starts the work?

| Type | Who starts the work | It gets |
|---|---|---|
| `api` | another program | an address, copies, a share of the calls when a new version comes |
| `web` | a person in a browser | the same, and it can be opened to the internet |
| `worker` | a message | one topic to read from, and five tries for each message |
| `job` | the clock, or one of us by hand | a time, and an alarm when it does not end well |
| `custom` | you say | one container, started your own way. It leaves the path, so Security agrees. The rules stay on |

## What it keeps

| Type | For | Good to know |
|---|---|---|
| `database` | rows that belong together | PostgreSQL, one for each app and environment. Nobody else can open it |
| `topic` | messages from one part to another | the same message can come twice |
| `files` | files that have to stay | not for what belongs into a row |

## If you write nothing else

These come by themselves, and you write a line only to change one:

| | Development | Staging | Production |
|---|---|---|---|
| Copies | 1 | 1 | 2 |
| Size | small | small | small |

Every key of the file, with what it takes, stands in the contract [app-file](https://github.com/pavedroads/specs/tree/main/contracts/app-file).
