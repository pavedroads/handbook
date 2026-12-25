---
kind: understand
says: "Settings of the organisation stand in files, and a program compares GitHub with them each hour."
owner: security
look-again: 2027-06-24
needs: []
---

# GitHub's settings are files

## What we do

Whatever GitHub lets a program set stands in files in `org`. Two people agree on a change. A program writes it, reads it back, and compares everything each hour. What has only a button stands on a short list, and somebody looks at it once a month.

## Why

On GitHub one owner changes a setting with one click, and nobody sees it. Most of our locks hang on such settings. In a file a change has a reason, a second person and a history.

## What else we looked at

- **Otterdog.** It does most of this. It has no boards, and we would keep a part of our own beside it. It is our second way.
- **Terraform.** It lacks two parts of the settings that we need, and keeps a file with everything it knows, which has to be guarded too.
- **A page that says how everything should be set.** It is wrong from the first evening on which somebody is in a hurry.

## Who decided it

The owner of this organisation.

## Since when

24 December 2026.

## When we look again

When Otterdog can do boards, or when GitHub gives more of its buttons to programs.
