const http = require('http');
const PORT = process.env.PORT || 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('NordSafe Backend is working! Port: ' + PORT);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('Test server running on port ' + PORT);
});
