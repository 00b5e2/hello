# hello

A tiny site to try 00b5e2: a Node server with no dependencies. It answers `/` with a small page and `/healthz` with `{"ok":true,"commit":"<sha>"}`, the commit that runs (00b5e2 gives it in `B5E2_GIT_COMMIT_SHA`), on the port in `PORT`.

Live at **https://hello.00b5e2.app**.

```sh
npm start      # http://localhost:3000
npm test
```

Deploy it with the 00b5e2 CLI:

```sh
git clone https://github.com/00b5e2/hello && cd hello
00b5e2 init --name hello     # the project, from this folder's GitHub repo
00b5e2 deploy                # development on https://hello.00b5e2.dev
00b5e2 promote               # the same image in production on https://hello.00b5e2.app
```

The server is the project's main site, so it takes the project address. Production on hello.00b5e2.app is public. Development on hello.00b5e2.dev is private to the project's organisation and answers 401 to everyone else.

With the GitHub App 00b5e2 on the repo, every push to `main` deploys to development too.
