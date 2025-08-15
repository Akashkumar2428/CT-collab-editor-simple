# Minimal Real-Time Collaborative Editor (Quill + Yjs)

This is a zero-build demo: just run the WebSocket server and open `client/index.html` in your browser.
Multiple tabs editing the same document ID will collaborate in real time.

## Prerequisites
- Node.js 18+

## Run the WebSocket Server
```bash
cd server
npm install
npm start
```

The server exposes WebSocket at `ws://localhost:1234/<docId>`.

## Open the Client
- Open `client/index.html` from this folder (double-click or drag into the browser).
- Ensure your browser allows loading local files with CDN scripts (Chrome/Edge/Safari are fine).
- Click **Connect** (or change the Document ID) and repeat in a second tab to observe collaboration.

## Notes
- This demo is intentionally minimal (no auth, no database). Use the PDF guide for a full stack version.
- If you need persistence, integrate snapshots on the server and store them in MongoDB or PostgreSQL.
