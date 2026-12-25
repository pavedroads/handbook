---
kind: do
says: A page for one team, or for everybody of ours. Your app finds out who is there.
owner: platform
look-again: 2027-06-25
needs: [create, staff-door, test-copy, release]
---

# Open a page for your own people

Whoever opens such a page signs in first. Your app never sees anybody else, and it reads who is there. You write no sign-in of your own.

1. **Say who may come.** In `app.yaml`, at a component of the type `web`:

    <!-- try: lines of app-file of payouts -->
    ```yaml
    components:
      desk:
        type: web
        openTo: [team/settlement]
    ```

    `team/settlement` are the people of that team. Two teams? `[team/checkout, team/settlement]` lets both in. `staff` is everybody in a team of ours, and no guest. `public` is something else: the whole internet, and Security has to agree.

2. **Read who is there.** Each call brings a name, as it stands in the team file:

    <!-- try: shown, because it is the code of your own app -->
    ```ts
    const person = call.headers['x-pavedroads-person']      // chloe-dubois
    ```

    Nobody can write this header themselves: the gateway puts the true name over it. No name in it? Then the call came another way, so show nothing.

3. **Try it on your laptop.** `pave app run` puts in the name with which you are signed in.

4. **Open it.** After the release it stands at `http://desk-payouts.staff.production.pavedroads.localhost:7080`: the component, the app, and `staff` before the environment. The first `web` or `api` of an app goes without the name of the component.

A preview is always such a page: everybody of ours can open it, whatever `openTo` says.

## If it fails

- **"This page is for Settlement":** you are signed in, and you are not in that team. Ask one of them. They can show you what you need, or [take you into the team](change-who-is-in.md).
- **"Your sign-in has ended":** a form came later than five minutes after you opened the page. Nothing was sent. Open the page in a new tab, come back, and send it once more.
- **"That came from another page":** your app takes only what somebody presses on its own pages. So a form has to stand on a page of the same component.
- **Your page asks its own app by script, and reads 401 after a while:** a visit lasts five minutes, and opening a page renews it. Let the script load the page again when it reads 401.
- **"The sign-in does not answer":** [it is our turn](../no/our-turn.md). Whoever is in stays in for up to five minutes.

## Signing out

Every such page has the address `/.pavedroads/sign-out`. Put a link to it on your page.

## To end it

Take the line out of `openTo` and put that live. The address is gone a few seconds later.
