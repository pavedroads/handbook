# Spec Delta

## Purpose

Everything that we publish, at one address: the handbook and the wiki of every team as one site with one search, the slides, and what programs read.

## ADDED Requirements

### Requirement: One public address

`https://pavedroads.dev` SHALL hold the handbook, the wikis under `/teams/<team>/`, the slides under `/slides/`, the schemas of `specs` under `/schemas/`, and a page for each kind of signed statement under `/evidence/`. `www` SHALL lead there. Programs read the last two, so their addresses SHALL never change. The running platform SHALL never answer there (`platform-clusters/demo-machine`).

#### Scenario: After a talk

- **WHEN** a visitor opens `www.pavedroads.dev/slides/`
- **THEN** they see the slides, and nobody asks them to sign in

### Requirement: Nobody else can use the address

The domain SHALL be proven to GitHub before it points there, or a stranger could put a site of their own on it. Its records SHALL say who alone may issue a certificate for it, and that nobody sends mail in its name.

#### Scenario: A stranger wants the name

- **WHEN** a stranger gives `pavedroads.dev` to a site of their own on GitHub
- **THEN** GitHub refuses it

### Requirement: One site and one search

The handbook and the wikis of all teams SHALL be one site with one search. A wiki can't reach any address but its own. Every page has a button that opens its file for a change. The wiki of a team that has ended stays (`org/wikis`), and each of its pages SHALL say whom to ask today.

#### Scenario: Leila looks for the payout file

- **WHEN** Leila searches for "payout file"
- **THEN** the page of Settlement and the one of the handbook come up in one list

### Requirement: A change is there within ten minutes

A change on `main` of the handbook or of a wiki SHALL be on the site within 10 minutes, by itself. A wiki asks Pave for the new build (`org/wikis`). While Pave is down, the site SHALL stay as it is.

#### Scenario: Ben mends one line

- **WHEN** Ben changes "How we work" in the wiki of Checkout at 11:00
- **THEN** the site shows it by 11:10

### Requirement: One broken page stops only itself

A page that can't be built SHALL keep its last good version on the site, and every other page goes on. The team gets a card that names the page and the line.

#### Scenario: A page of Settlement breaks

- **WHEN** Ravi saves a page that can't be built, and Ben a good one
- **THEN** Ben's change is there within 10 minutes
- **AND** a card tells Settlement which line is wrong

### Requirement: Raw HTML waits for a reader

A page with HTML in it SHALL stay out of the site until somebody from Platform has read exactly this version. Until then its last good version stays.

#### Scenario: A form from somewhere else

- **WHEN** Ben copies a form into a page, and the form asks for a password
- **THEN** the site does not show it, and a card tells Checkout why

### Requirement: A wiki brings text and pictures only

The site SHALL take text and plain pictures from a wiki, and nothing that a browser or our build could run: no program, no template, no setting.

#### Scenario: Somebody has Ben's account

- **WHEN** they put a script, and new settings for the site, into the wiki of Checkout
- **THEN** neither of them reaches the site, or runs while it is built
