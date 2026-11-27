import { createHmac } from "node:crypto";
const memory = new Map<string, { count: number; expires: number }>();
export async function allowContactRequest(identifier: string): Promise<boolean> {
  const key = createHmac(
    "sha256",
    process.env.CONTACT_RATE_LIMIT_SECRET || "local-development-only",
  )
    .update(identifier)
    .digest("hex");
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL,
    token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && token) {
    const response = await fetch(redisUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        "EVAL",
        "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n",
        1,
        `ag:contact:${key}`,
        3600,
      ]),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Rate limit service unavailable");
    const result = (await response.json()) as { result?: number; error?: string };
    if (typeof result.result !== "number" || result.error)
      throw new Error("Rate limit service unavailable");
    return result.result <= 5;
  }
  if (process.env.NODE_ENV === "production")
    throw new Error("Shared rate limiting is not configured");
  const now = Date.now();
  for (const [entry, value] of memory) if (value.expires <= now) memory.delete(entry);
  if (memory.size >= 5000 && !memory.has(key)) return false;
  const entry = memory.get(key);
  if (!entry) {
    memory.set(key, { count: 1, expires: now + 3600000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= 5;
}
