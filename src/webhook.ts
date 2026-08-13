import { createHmac, timingSafeEqual } from "node:crypto";

export function verifyDofekWebhook(rawBody: string, timestamp: string, signature: string, secret: string, now = Date.now()): boolean {
  const age = Math.abs(now - Date.parse(timestamp));
  if (!Number.isFinite(age) || age > 5 * 60_000) return false;
  const expected = `sha256=${createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex")}`;
  const actual = Buffer.from(signature);
  const wanted = Buffer.from(expected);
  return actual.length === wanted.length && timingSafeEqual(actual, wanted);
}
