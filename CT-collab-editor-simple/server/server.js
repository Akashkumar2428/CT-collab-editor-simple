import http from "http";
import { WebSocketServer } from "ws";
import { setupWSConnection } from "y-websocket/bin/utils.js";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Yjs WebSocket server is running. Connect clients via ws://localhost:1234/<docId>\n");
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
  // docName is path without leading '/'
  const docName = (req.url || "/").slice(1) || "default-doc";
  setupWSConnection(ws, req, { docName });
});

const PORT = process.env.PORT || 1234;
server.listen(PORT, () => console.log("WebSocket server listening on", PORT));
