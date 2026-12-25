---
kind: do
says: One line in one file lets a person in, moves them, or lets them go.
owner: security
look-again: 2027-03-25
needs: [people]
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

An approver of each team agrees, and one of the two may be the one who asks. The old rights end first. The request lists the open cards that need a new name.

## Somebody is away

Everybody may mark themselves, alone. Open the file of your team in [org](https://github.com/pavedroads/org/tree/main/teams), and give your own line the first day on which you are back:

<!-- try: lines of team-file -->
```yaml
members:
  yuki-tanaka: {role: approver, away: 2027-01-15}
```

The access stops and the place stays, until that day.

## Somebody leaves

<!-- try: run -->
```console
$ pave team remove owen-price --leaves
```

Without `--leaves` they only leave this team, and stay with us.

Sign-ins end within five minutes, GitHub with the merge. In a hurry Security does it alone, at once.

## If it does not work

- **Three people would go at once:** the check stops and asks. It takes nobody out by mistake.
- **You changed a right by hand on GitHub:** within the hour it is as the file says, and Security is told.
