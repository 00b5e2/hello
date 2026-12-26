// A tiny web server with no dependencies: a page at / and a health check at /healthz.
const http = require("node:http");

const port = Number(process.env.PORT) || 3000;
const commit = process.env.SOURCE_COMMIT || process.env.COMMIT || "unknown";

function page() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>hello</title>
<style>
  :root { color-scheme: light dark; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: #00b5e2; color: #000; }
  main { text-align: center; padding: 16px; }
  h1 { font-size: 48px; margin: 0 0 8px; }
  p { margin: 0; }
</style>
</head>
<body>
<main>
  <h1>hello</h1>
  <p>Hosted on 00b5e2.</p>
</main>
</body>
</html>
`;
}

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    res.end(JSON.stringify({ ok: true, commit }));
    return;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page());
});

if (require.main === module) {
  server.listen(port, () => console.log(`hello listening on ${port}`));
}

module.exports = { server };
