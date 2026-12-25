# Spec Delta

## Purpose

How somebody new comes from the invitation to a change that customers use, all on one day, and what helps when they get stuck.

## ADDED Requirements

### Requirement: Nothing to wait for in the morning

A page for leads SHALL say what to do in the week before: ask for the line of the new person (`org/people`), see that they signed in and that Security confirmed their second factor (`security-guardrails/approval`), choose a guide, and put a small first card on the board. On the first morning every right SHALL already work, their yes included.

#### Scenario: Owen begins on Monday

- **GIVEN** Sofia followed the page, and Daniel confirmed Owen's second factor
- **WHEN** Owen signs in on Monday at 09:30
- **THEN** Owen can open the wiki, the board and every app of Checkout
- **AND** a card in payments already has Owen's name on it

### Requirement: Two commands make a laptop ready

Once `pave` is there, `pave login` and `pave doctor` SHALL be enough. `pave doctor` reads what a repository needs, and says what is missing and how to get it. The handbook SHALL NOT list tools or versions itself, because such a list is wrong a month later.

#### Scenario: One tool is too old

- **WHEN** Owen runs `pave doctor` in payments, with last year's Node on the laptop
- **THEN** it names the version that payments needs, and the command that gets it

### Requirement: A morning to build something and break it

The tutorial SHALL lead somebody through an app of their own: build it, break it, mend it, retire it. It SHALL be done in a morning, need nobody else, touch nothing real, and leave nothing running.

#### Scenario: Owen breaks the practice app

- **WHEN** Owen merges the change with which the tutorial breaks `practice-owen`
- **THEN** `pave app status practice-owen` says what is wrong
- **AND** the next page shows how to find the cause, and to mend it

### Requirement: A first change on the first day

Somebody new SHALL be able to bring a change to customers on the first day, and in the same way as everybody: a pull request, a test copy, somebody who reads it, an approver who says yes. The first one has no short cut, and no longer way.

#### Scenario: Owen's change is live

- **GIVEN** Leila read Owen's change in payments at 14:30, on its test copy
- **WHEN** Owen asks for production at 16:00, and Sofia says yes
- **THEN** customers get it, and the run record says that Owen wrote it

### Requirement: Somebody new reads along first

The handbook SHALL tell somebody new to read changes beside a colleague first, who gives the yes. When they are ready to read alone, their lead says so. No machine checks it.

#### Scenario: Owen's first week

- **WHEN** a change of Leila waits for a reader
- **THEN** Owen reads it beside Yuki, and Yuki gives the yes

### Requirement: The page is wrong, never the reader

Every page of the handbook SHALL have a link "This did not work". It opens an issue with the page and its version filled in, and Platform answers within one working hour. What helped SHALL then go into the page, so that nobody asks the same thing twice.

#### Scenario: A step that fails

- **WHEN** Owen sends one sentence about step 4 of the tutorial at 10:40
- **THEN** Tom answers before 11:40
- **AND** Owen is asked whether the mended page is clear
