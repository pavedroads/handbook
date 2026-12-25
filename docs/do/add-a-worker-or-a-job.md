---
kind: do
says: Give your app a part that works on messages, or one that the clock starts.
owner: platform
look-again: 2027-03-25
needs: [create, alarms]
---

# Add a worker or a job

Ask one question: who starts the work?

- A message starts it: it is a **worker**.
- The clock starts it, or one of us by hand: it is a **job**.

If another program calls it, it is an `api`. If a person opens it in a browser, it is a `web`. [All types](https://pavedroads.github.io/handbook/look-up/types/) stand on one page.

## A worker

1. Add the worker, and the topic that brings its messages:

    <!-- try: run -->
    ```console
    $ pave app add refund-asked --type topic
    $ pave app add sender --type worker
    ```

2. In `app.yaml`, both the component that sends and the worker name the topic:

    <!-- try: lines of app-file -->
    ```yaml
    components:
      api:
        type: api
        uses: [refund-asked]
      sender:
        type: worker
        uses: [refund-asked]
    resources:
      refund-asked: {type: topic}
    ```

3. Write what happens with one message. The same message can come twice, so doing it twice has to be as good as once.

A worker uses exactly one topic. After five tries a message is put aside, and stands on your team's morning list.

## A job

1. Add it, with its time in the five fields of cron:

    <!-- try: run -->
    ```console
    $ pave app add daily-check --type job --schedule "0 6 * * 1-5"
    ```

    Pave says in words when it runs next: "06:00, Monday to Friday, London time". Write `by hand` when nobody but you starts it.

2. Say by when it has to be done. Without a good end by then an alarm opens an issue:

    <!-- try: lines of app-file -->
    ```yaml
    components:
      daily-check:
        type: job
        schedule: "0 6 * * 1-5"
        objectives: {within: 30 minutes}
    ```

The clock starts a job in production only. Everywhere else Pave runs each new version twice in a row, and the second run must change nothing.

## If it fails

- **"Does a message start it? Use worker":** you wrote a type that we do not have. Pave names the one you probably mean.
- **The second run changed something:** the job is not safe to repeat. Look first whether the work is done already, then do it.
