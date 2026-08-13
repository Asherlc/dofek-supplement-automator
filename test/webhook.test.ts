import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyDofekWebhook } from "../src/webhook.js";

describe("verifyDofekWebhook", () => {
  it("accepts a fresh correctly signed body", () => {
    const timestamp = "2026-08-12T20:00:00.000Z";
    const body = JSON.stringify({ id: "event-1" });
    const signature = `sha256=${createHmac("sha256", "secret").update(`${timestamp}.${body}`).digest("hex")}`;
    expect(verifyDofekWebhook(body, timestamp, signature, "secret", Date.parse(timestamp))).toBe(true);
  });

  it("rejects stale timestamps", () => {
    expect(verifyDofekWebhook("body", "2026-08-12T19:00:00.000Z", "sha256=bad", "secret", Date.parse("2026-08-12T20:00:00.000Z"))).toBe(false);
  });
});
