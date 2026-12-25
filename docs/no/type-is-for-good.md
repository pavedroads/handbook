---
kind: do
says: A component or a resource can't change its type.
owner: platform
look-again: 2027-06-25
needs: [create]
---

# A type is for good

**You read:** that the type of a component or a resource was changed. Exit code 3.

**It means:** a worker and an api are started, watched and released in different ways. The engine can't turn one into the other, and we do not pretend that it could.

**What to do now**

1. Put the old type back.
2. Add a new component with the type you want. `pave app add` does it.
3. Move the calls or the messages.
4. Take the old one out, in a change of its own.

For a database: the new one is empty. Moving the data is a change that you plan. See [Would be lost](would-be-lost.md).
