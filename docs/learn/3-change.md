---
kind: learn
says: Make a change, and follow it from your laptop to staging.
owner: platform
look-again: 2027-03-25
needs: [create, test-copy]
---

# 3. Change it

Now you do what you will do every day: change something, and see it run.

## Get the code

Pave has already copied the repository into a folder with the name of the app.

<!-- try: run in the app -->
```console
$ cd practice-owen
$ git switch -c say-hello
```

Open `app.yaml`. It is short, because everything else has a safe default. It says what the app is, and never how to run it.

## Change it

So far your app answers one question: what it is. Teach it to greet.

1. **First the test.** Write this at the end of `tests/api.test.ts`:

    <!-- try: written at the end of tests/api.test.ts -->
    ```ts
    test('Owen says hello', async t => {
      const { address } = await start(t, 'api')
      const answer = await fetch(`${address}/hello/Owen`)
      assert.deepEqual(await answer.json(), { message: 'Hello, Owen' })
    })
    ```

2. **See it fail.** The first command gets the packages, and you need it only once:

    <!-- try: run in the app, and the last one fails -->
    ```console
    $ npm ci
    $ npm test
    ```

    One test is red: your app can't greet yet. A test that has never failed proves nothing.

3. **Then the code.** Write this into `src/api.ts`, above the line that begins with `'GET /'`:

    <!-- try: written into src/api.ts, above 'GET /' -->
    ```ts
    'GET /hello/:name': {
      action: 'anybody',
      answer: ({ path }) => ({ body: { message: `Hello, ${path.name}` } })
    },
    ```

    Run `npm test` again. Now every test is green.

4. **And its purpose.** In `app.yaml`, change `purpose` to a sentence of your own.

## Check at your desk

<!-- try: read, because it compares with the apps on GitHub, and there are none yet -->
```console
$ pave app check
```

This is the same check that runs on the pull request, so you learn here what would be refused there. It takes seconds.

Try a mistake too. Write `tier: lo` in place of `tier: low`, and check again:

<!-- try: pave app check answers, with tier: lo in place of tier: low -->
```text
app.yaml line 6: tier: lo does not exist.
Did you mean low?
```

A good no says which line, and what you probably meant. Put `low` back.

## Send it

<!-- try: run in the app -->
```console
$ git commit -am "Say hello"
$ git push -u origin say-hello
```

Open the link that `git push` prints, and make the pull request. After a few minutes you see green checks, and a link to a test copy with your change in it. Put `/hello/` and your name behind its address.

For a real app a colleague would read it now. For a practice app the check `approval` passes by itself, and says so.

## Merge it, and follow it

Press "Merge" on GitHub. From here nobody presses anything: the version is built once, signed, and started in development. When it is healthy there, it goes to staging.

<!-- try: run -->
```console
$ pave app status practice-owen
```

[Next: break it](4-break.md){ .next }
