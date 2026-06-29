const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'release-guard-api' }));
    return;
  }
  res.writeHead(404);
  res.end();
});

const port = process.env.PORT || 8080;
server.listen(port, () => console.log(`listening on ${port}`));
