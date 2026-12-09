const http = require('http');
const httpProxy = require('http-proxy');

const proxy = httpProxy.createProxyServer({
  target: 'https://51.195.190.223:11232',
  ws: true,
  changeOrigin: true
});

proxy.on('error', (err, req, res) => {
  if (res && !res.headersSent) res.writeHead(502).end('Proxy error');
});

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Yobhbersmp Eaglercraft Proxy Online');
});

server.on('upgrade', (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.listen(process.env.PORT || 8080, () => {
  console.log('Proxy listening on port', process.env.PORT || 8080);
});
