import express from "express";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Build the Express application. Kept separate from the server bootstrap so
 * tests can import the app without binding to a network port.
 */
export function createApp() {
  const app = express();

  app.use(express.static(join(__dirname, "..", "public")));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/hello", (req, res) => {
    const rawName = typeof req.query.name === "string" ? req.query.name.trim() : "";
    const name = rawName.length > 0 ? rawName.slice(0, 100) : "World";
    res.json({ message: `Hello, ${name}!`, name });
  });

  return app;
}
