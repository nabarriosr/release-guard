const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

test('health endpoint', async () => {
  const server = http.createServer((req, res) => {
    res.end(JSON.stringify({ ok: true }));
  });
  await new Promise((r) => server.listen(0, r));
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/`);
  const body = await res.json();
  assert.equal(body.ok, true);
  server.close();
});
