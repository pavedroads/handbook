---
kind: look-up
says: Every address of the demo. They all lead to one computer.
owner: platform
look-again: 2027-06-25
needs: [portal, yes-page, create]
---

# Addresses

All pages of the demo stand on one computer, behind one door with the number 7080. Names that end with `.localhost` always lead to the computer in front of you. So these links work only on the machine of the demo, or while you are connected to it.

## Your apps

| What | Address |
|---|---|
| in development | `http://<app>.development.pavedroads.localhost:7080` |
| in staging | `http://<app>.staging.pavedroads.localhost:7080` |
| in production | `http://<app>.production.pavedroads.localhost:7080` |

An app without a `web` part that is open to the public has no page. `pave app open` knows where to go.

## Ours

| What | Address |
|---|---|
| a small page that leads to all others | `http://pavedroads.localhost:7080` |
| the portal, with a page for each app | `http://portal.pavedroads.localhost:7080` |
| the page for a yes, and for your keys | `http://approve.pavedroads.localhost:7080` |
| the sign-in | `http://login.pavedroads.localhost:7080` |
| Pave's own API | `http://api.pavedroads.localhost:7080` |

The page for a yes is the only one that ever asks for your key.

## In your program

Never write an address into your code. Each component gets what it needs as settings: `PAYMENTS_URL` for an app that it calls, and one for each database, topic and folder that it uses. They differ in each environment, and your code does not.
