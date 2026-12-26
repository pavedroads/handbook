---
kind: do
says: Your second factor is lost, stolen or new. What to do, in order.
owner: security
look-again: 2027-03-25
needs: [yes-page]
---

# My key is gone

Your key is what says yes for you: a security key, or the finger or face sensor of your laptop.

## It may be stolen

1. Tell Security now, at any hour. [The file of the team](https://github.com/pavedroads/org/blob/main/teams/security.yaml) says who they are, and [the rota](https://github.com/pavedroads/org/blob/main/rota.yaml) who is on call.
2. They put you out at once. Your sign-in closes, your keys are gone, and every yes of yours that was not used yet is asked again.
3. When it is safe, two people let you in again. Somebody from Security reads your line in our list before it comes back, so it takes some minutes. They tell you when you can sign in.
4. Add a new key, as in step 1 below. Somebody from Security confirms it.

Do not wait until you are sure. Being put out for an hour costs little.

## It is lost or broken

1. Open `http://approve.pavedroads.localhost:7080/keys` and add a new key. It does not count yet. If the sign-in does not let you get that far, read the next part first.
2. If you still have your old key, confirm the new one with it. That is all.
3. If not, ask somebody from Security. They have to see or hear that it is you, on a call that they start. Then they confirm the new key on their page.
4. Take the old key off as soon as the new one counts: `Take it off` stands beside it on the same page.

## The sign-in asks for the key that is gone

The sign-in has a key of its own, and it asks for that one in each new browser. A key that lives in one laptop is in no other browser.

1. Is it on your phone, or in a password manager that you have here too? Then choose that one when the browser asks.
2. If not, ask somebody from Security. They have to see or hear that it is you, on a call that they start.
3. They open `http://approve.pavedroads.localhost:7080/hurry`, put you out, and let you in again. The sign-in forgets its key with that, and your keys for a yes wait until somebody confirms them again.
4. Sign in with GitHub. You are asked for a new key, and it counts for the sign-in at once. Then go on with step 1 above.

## Before it happens

Add a second key today, and keep it in another place. Then you need nobody when the first one is gone.

## If you get a message about a new key that you did not add

Somebody has your sign-in. They can do nothing with the key, because it is not confirmed. Tell Security now, and read [That was not me](that-was-not-me.md).
