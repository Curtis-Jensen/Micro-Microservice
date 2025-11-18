const http = require("http");

// when someone visits http://localhost:3000, this runs
const server = http.createServer((req, res) => {
  if (req.url === "/gamestate") {
    // make a call to the Game State Service
    http.get("http://localhost:3001", (gameRes) => {
      let data = "";

      gameRes.on("data", (chunk) => (data += chunk));
      gameRes.on("end", () => {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Auth Service called Game State Service: " + data);
      });
    });
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Auth Service says hi!");
  }
});

server.listen(3000, () => {
  console.log("Auth Service running on http://localhost:3000");
});
