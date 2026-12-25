---
kind: do
says: One line in one file lets a person in, moves them, or lets them go.
owner: security
look-again: 2027-03-25
needs: [people, leaving]
---

# Somebody joins, moves, leaves or is away

Who is in stands in one file for each team, in the repository [org](https://github.com/pavedroads/org). Every right follows from it.

## Somebody joins

1. The new person signs in once with their GitHub account. That proves the number of the account, and opens nothing.
2. An approver of the team asks:

    <!-- try: run -->
    ```console
    $ pave team add a-real-account --team checkout --role engineer
    ```

3. One person from Security agrees, because this account is new to us.
4. GitHub writes an invitation. It is good for seven days, and wants a second factor first.
5. A minute after they accept, they can work: repositories, board, wiki and Pave.

## Somebody becomes an approver

The same command with `--role approver`. One person from Security agrees. Nobody gives a right to themselves.

## Somebody changes team

<!-- try: run -->
```console
$ pave team move leila-haddad --team settlement
```

An approver of each team agrees, and one of the two may be the one who asks. The old rights end first.

## Somebody is away

Everybody may say it for themselves, alone. Name the day on which you are back:

<!-- try: run -->
```console
$ pave team away --until 2027-01-15
```

The access stops and the place stays, until that day. Back earlier? `pave team away --back`. For somebody else a second person has to agree.

## Somebody leaves

<!-- try: run -->
```console
$ pave team remove owen-price
```

They leave us for good, and their account goes too. Somebody who only changes team goes with `pave team move`.

With the merge nobody of that name can sign in any more. A pass that they still hold ends by itself, so every door is closed within five minutes. GitHub follows with the same merge. In a hurry Security does it alone, at once.

## If it does not work

- **Three people would go at once:** the check stops and asks. It takes nobody out by mistake.
- **You changed a right by hand on GitHub:** within the hour it is as the file says, and Security is told.
