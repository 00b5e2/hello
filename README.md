# hello

A tiny site to try 00b5e2: a Node server with no dependencies. It answers `/` with a small page and `/healthz` with `{"ok":true}`, on the port in `PORT`.

```sh
npm start      # http://localhost:3000
npm test
```

Deploy it with the 00b5e2 CLI:

```sh
git clone https://github.com/00b5e2/hello && cd hello
00b5e2 init --name hello     # the project, from this folder's GitHub repo
00b5e2 deploy                # https://hello.00b5e2.dev
00b5e2 promote               # the same image on https://hello.00b5e2.app
```
