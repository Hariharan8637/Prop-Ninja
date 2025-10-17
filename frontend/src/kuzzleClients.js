// src/kuzzleClient.js
import { Kuzzle, WebSocket } from "kuzzle-sdk";

const kuzzle = new Kuzzle(new WebSocket("localhost", { port: 7512 }));

const connectKuzzle = async () => {
  try {
    if (!kuzzle.connected) await kuzzle.connect();
    console.log("✅ Connected to Kuzzle");
  } catch (err) {
    console.error("❌ Kuzzle connection failed:", err.message);
  }
};

export { kuzzle, connectKuzzle };
