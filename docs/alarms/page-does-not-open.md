---
kind: do
says: A page cannot be reached from outside, although the app says that it is well.
owner: platform
look-again: 2027-03-25
needs: [alarms]
---

# Alarm: the page does not open

**It says:** "Seen from outside, merchant-app in production does not open: it answers 503."

We open the page from outside every minute, as a visitor would. The page of a new app calls somebody only when it has never opened for half an hour.

## Do this first

1. Open it yourself. Today that works only on the computer that carries our clusters: we have no address of our own yet, so no phone reaches it.
2. It opens for you? We ask from one place, the approval machine. Then the way from there is broken, or the page answers and says that it is not well.
3. It does not open, and the app is healthy? Then the way in is broken, not the app. Do other pages open? If not, call Platform: it is the gateway.
4. Was there a release of this app? [Go back a version](../do/go-back-a-version.md).

**It says "the store of files"?** All copies of databases and all files of apps lie there. The apps go on, but files do not open, and no copy leaves. It is a box on the machine of the clusters, and Platform starts it again there.

## It is over when

The page has opened for five minutes. The issue closes by itself and says how long it took.
