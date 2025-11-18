const http = require("http");
const jwt = require("jsonwebtoken");
const SECRET = "dev-secret";

const server = http.createServer((req, res) => {
  if (req.url.startsWith("/token")) {
    const url = new URL(req.url, "http://localhost");
    const userId = url.searchParams.get("userId") || "guest";
    const token = jwt.sign({ userId, role: "player" }, SECRET, { expiresIn: "10m" });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ token }));
    return;
  }

  if (req.url === "/gamestate") {
    http.get("http://localhost:3001", (gameRes) => {
      let data = "";
      gameRes.on("data", (c) => (data += c));
      gameRes.on("end", () => {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Auth called Game State: " + data);
      });
    }).on("error", (err) => {
      res.writeHead(502);
      res.end("Upstream error: " + err.message);
    });
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Auth Service says hi!");
});

server.listen(3000, () => {
  console.log("Auth Service running on http://localhost:3000");
});
