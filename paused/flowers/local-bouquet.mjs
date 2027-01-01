import { readFileSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One small shared file for the local Astro server. No visitor or note data.
export const localBouquet = {
  name: "local-bouquet",
  apply: "serve",
  configureServer(server) {
    const directory = join(server.config.root, ".local");
    const file = join(directory, "bouquet.json");
    server.middlewares.use("/api/flowers", (req, res) => {
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Content-Type", "application/json");
      const fail = status => res.writeHead(status).end("{}");
      if (req.method !== "GET" && req.method !== "POST") return fail(405);
      try {
        let bouquet;
        try {
          bouquet = JSON.parse(readFileSync(file, "utf8"));
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
          bouquet = { total: 0, flowers: [] };
        }
        if (req.method === "POST") {
          if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return fail(403);
          const kind = req.headers["x-flower"];
          if (!["daisy", "tulip", "forget-me-not"].includes(kind)) return fail(400);
          // Replace the oldest stem once all seven spots in the jar are full.
          bouquet.flowers[bouquet.total % 7] = kind;
          bouquet.total++;
          mkdirSync(directory, { recursive: true });
          writeFileSync(file + ".tmp", JSON.stringify(bouquet) + "\n");
          renameSync(file + ".tmp", file);
        }
        res.end(JSON.stringify(bouquet));
      } catch (error) {
        console.error("Could not access the local bouquet", error);
        fail(500);
      }
    });
  },
};
