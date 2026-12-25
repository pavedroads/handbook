---
kind: do
says: A page cannot be reached from outside, although the app says that it is well.
owner: platform
look-again: 2027-03-25
needs: [alarms]
---

# Alarm: the page does not open

**It says:** "merchant-app does not open from outside since 02:36."

We open the page from outside every minute, as a visitor would.

## Do this first

1. Open it yourself, from another network than usual, such as your phone.
2. It opens for you? Then look at where it was asked from. The issue names both places.
3. It does not open, and the app is healthy? Then the way in is broken, not the app. Do other pages open? If not, call Platform: it is the gateway.
4. Was there a release of this app? [Go back a version](../do/go-back-a-version.md).

## It is over when

The page opens from both places for 30 minutes.
