const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  // This function runs on every request (req, res)
  res.end("Bonjour depuis Node.js (avec nodemon)");
  // Always call res.end() to signal that the response is complete.
});

server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});




