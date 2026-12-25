---
kind: do
says: Every no of Pave, by its exit code, with a page for each.
owner: platform
look-again: 2027-06-25
needs: [command]
---

# When Pave says no

A good no says whose turn it is. Look at the exit code first. It stands at the end of the answer, and a script reads it with `$?`.

| Exit code | Whose turn | In one sentence |
|---|---|---|
| 0 | nobody's | It is done |
| 3 | yours | Mend what you typed or wrote, and try again |
| 4 | yours | Sign in again |
| 5 | somebody else's | They have the role, you don't |
| 6 | a rule's, or a limit's | The answer names the rule, the fix and who decides |
| 9 | ours | The platform failed. It is not you |
| 10 | time's | Accepted, and not ready yet |

After every no but 9, nothing was made and nothing was changed. After a 9 the answer says what is done and what is not.

## 3: mend it

- [Not a word we know](not-a-word.md)
- [The name is taken](name-is-taken.md) and [The name does not fit](name-does-not-fit.md)
- [There is no such thing](not-found.md)
- [Somebody asked for this already](already-under-way.md)
- [The door is closed](door-is-closed.md)
- [A type is for good](type-is-for-good.md)
- [This looks like a secret](looks-like-a-secret.md)

## 4: sign in

- [Sign in again](sign-in-again.md)

## 5: ask somebody

- [Not your role](not-your-role.md)
- [Nobody else has read it yet](nobody-else-read-it.md)
- [An agent is never one of the two](an-agent-never-says-yes.md)

## 6: a rule or a limit

- The ten rules, each with its page: [SEC-01 to SEC-10](../rules/index.md)
- [Over the budget](over-the-budget.md)
- [Not healthy for long enough](not-healthy-yet.md)
- [Nobody has looked at this version](nobody-looked-at-it.md)
- [It calls an app that is not there](calls-an-app-that-is-not-there.md)
- [Somebody still calls it](still-called.md)
- [Too old to go back to](too-old-to-go-back-to.md)
- [Something would be lost](would-be-lost.md)
- [Something private is in the change](something-private.md)
- [This base is not ours](base-not-ours.md)
- [An action without its commit](action-without-commit.md)

## 9 and 10: us, and time

- [It is our turn](our-turn.md)
- [Not ready yet](not-ready-yet.md)
