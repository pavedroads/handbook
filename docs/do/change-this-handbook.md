---
kind: do
says: Mend a page, or write a new one.
owner: platform
look-again: 2027-06-25
needs: []
---

# Change this handbook

## You found something wrong

Press "This did not work" at the end of the page, and write one sentence. That is enough.

## You want to mend it yourself

1. Press the pen beside the title. It opens the right file on GitHub, also for a page that is made from another file.
2. Change it, and open a pull request.
3. The checks look at links, examples and words. If one is red, it names the page and the line.
4. Somebody from Platform reads it.
5. Ten minutes after the merge the change is on this site.

## You want a new page

1. Decide what kind it is. A page is of one kind only:

    | Kind | The reader says | The page |
    |---|---|---|
    | Learn | I am new. Take me by the hand | one safe way, step by step |
    | Do | I have something to finish | the steps of one task, and what to do if one fails |
    | Look up | I need the exact answer | complete, and in one order |
    | Understand | I want to know why | reasons, and what else we looked at |

    If it wants to be two of them, write two pages.

2. Copy a page of that kind, and keep the facts at its top: who answers for it, and when somebody looks at it again.
3. Name what it leans on in `needs`. While that does not run, the page says so by itself.
4. Add it to `docs/nav.yaml`.

## You want to change the slides

1. Open `slides/paved-roads-slides.drawio` in [draw.io](https://www.drawio.com), and change it. Save it unpacked, so that others can read your change.
2. Export all pages as a PDF over `slides/paved-roads-slides.pdf`. A check compares the two, word for word.
3. Mend what we say to that slide in `slides/words.md`.

A file whose properties name a person, an address or a folder is refused.

## How we write

- Short sentences and everyday words. Many of us learned English later.
- Say what happens, not what "should be possible".
- One word for one thing. [Our words](../look-up/words.md) has the list.
- Every example is tried by a test. If it can't be, say why.
- Never copy what stands in a contract. That page is made for you.
