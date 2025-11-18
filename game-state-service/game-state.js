const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Game State Service reporting for duty!");
});

server.listen(3001, () => {
  console.log("Game State Service running on http://localhost:3001");
});
