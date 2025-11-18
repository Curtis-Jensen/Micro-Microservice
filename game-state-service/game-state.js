const http = require("http");
const jwt = require("jsonwebtoken");
const SECRET = "dev-secret";

const server = http.createServer((req, res) => {
  const auth = req.headers["authorization"] || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

  try {
    if (!token) throw new Error("no token");
    const claims = jwt.verify(token, SECRET);
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Hello ${claims.userId}, Game State Service reporting for duty!`);
  } catch (e) {
    res.writeHead(401, { "Content-Type": "text/plain" });
    res.end("Unauthorized");
  }
});

server.listen(3001, () => {
  console.log("Game State Service running on http://localhost:3001");
});
