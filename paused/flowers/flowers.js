// Vercel supplies these server-only variables when Upstash Redis is connected.
const kinds = ["daisy", "tulip", "forget-me-not"];
const capacity = 7;

async function bouquet(kind) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Storage is not connected");

  const prefix = process.env.VERCEL_ENV === "production" ? "bouquet" : "bouquet-preview";
  const count = prefix + ":total";
  const stems = prefix + ":stems";
  // One Redis transaction keeps the total and the newest seven stems together
  // even when two visitors leave flowers at the same time.
  const commands = kind
    ? [["INCR", count], ["RPUSH", stems, kind], ["LTRIM", stems, -capacity, -1]]
    : [["GET", count]];
  commands.push(["LRANGE", stems, -capacity, -1]);
  const response = await fetch(url + "/multi-exec", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Storage unavailable");
  const rows = await response.json();
  if (!Array.isArray(rows) || rows.length !== commands.length || rows.some(row => row.error)) {
    throw new Error("Transaction failed");
  }
  const total = Number(rows[0].result ?? 0);
  const recent = rows.at(-1).result;
  if (!Number.isSafeInteger(total) || total < 0 || !Array.isArray(recent) ||
      recent.length !== Math.min(total, capacity) || !recent.every(name => kinds.includes(name))) {
    throw new Error("Invalid bouquet");
  }
  // Keep each flower in its original spot when the oldest one is replaced.
  const flowers = [];
  recent.forEach((name, i) => { flowers[(total - recent.length + i) % capacity] = name; });
  return { total, flowers };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  let kind;
  if (req.method === "POST") {
    if (req.headers.origin !== "https://" + req.headers.host) return res.status(403).json({});
    kind = req.headers["x-flower"];
    if (!kinds.includes(kind)) return res.status(400).json({});
  } else if (req.method !== "GET") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({});
  }
  try {
    return res.status(200).json(await bouquet(kind));
  } catch {
    return res.status(503).json({ error: "Bouquet unavailable" });
  }
}
