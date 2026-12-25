# Spec Delta

## Purpose

What every team follows and why, one page for each decision, so that nobody has to guess, to ask twice, or to decide it all over again.

## ADDED Requirements

### Requirement: One page answers six questions

Each decision SHALL have one page of its own. It says what we do, why, what else we looked at and why not that, who decided it, since when it holds, and when we look at it again. A page that leaves one of the six out SHALL NOT pass its check.

#### Scenario: Chloe asks why

- **WHEN** Chloe wonders why every yes is given in Pave, and not on GitHub
- **THEN** one page says why, what else we looked at, and who decided it

#### Scenario: Nothing else was looked at

- **WHEN** Mateo writes a decision, and leaves "What else we looked at" empty
- **THEN** the check refuses it, and names that heading

### Requirement: A new decision never hides the old one

A decision that holds SHALL NOT be rewritten. Whoever wants to change it writes a new page that names the old one. The old page stays, and its first line says which page took its place.

#### Scenario: An old link

- **GIVEN** a pull request from last year points to a decision
- **WHEN** Ravi follows that link today
- **THEN** Ravi reads what was decided then, and is led to what holds now

### Requirement: On its day we look again

On the day that the page names, a card SHALL ask its owner whether the decision is still right. The answer is a new day with one sentence why, or a new decision. A decision can also wait for something to happen, and then the card comes with that.

#### Scenario: A supported version is out

- **GIVEN** the decision "OpenRiti stays on v1.4.0-m.4 until there is a supported v1.4"
- **WHEN** the supported v1.4 comes out
- **THEN** a card in Platform's Inbox asks whether to move, and who tries it first

### Requirement: Only what every team follows

A decision about one app SHALL stay in the repository of that app, and one about how a team works in the wiki of that team. The handbook holds only what every team follows. A decision is a reason, and no page can say no to anybody: what says no is a rule with a test (`security-guardrails/rules`).

#### Scenario: A choice inside one app

- **WHEN** Leila decides how refunds counts the days
- **THEN** the reason stands in the pull request, and in `openspec/` of refunds
- **AND** the handbook does not change
