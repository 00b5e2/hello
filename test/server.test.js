const test = require("node:test");
const assert = require("node:assert");
process.env.B5E2_GIT_COMMIT_SHA = "a".repeat(40);
const { server } = require("../server.js");

test("answers / and /healthz", async () => {
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(base + "/");
  assert.equal(home.status, 200);
  assert.match(await home.text(), /hello/);
  const health = await fetch(base + "/healthz");
  assert.equal(health.status, 200);
  assert.equal(health.headers.get("cache-control"), "no-store");
  assert.deepEqual(await health.json(), { ok: true, commit: "a".repeat(40) });
  server.close();
});
