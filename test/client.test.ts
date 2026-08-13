import { describe, expect, it, vi } from "vitest";
import { DofekClient, DofekApiError } from "../src/dofek-client.js";

describe("DofekClient", () => {
  it("sends bearer auth and idempotency keys for dose writes", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(new Response(JSON.stringify({ occurrence_key: "schedule:2026-08-12", schedule_id: "00000000-0000-4000-8000-000000000001", definition_id: "00000000-0000-4000-8000-000000000002", supplement_name: "Magnesium", scheduled_date: "2026-08-12", current_event_id: "00000000-0000-4000-8000-000000000003", status: "taken" }), { status: 200 }));
    const client = new DofekClient({ baseUrl: "https://dofek.example", accessToken: "token", fetch });
    await client.recordDose("schedule:2026-08-12", "00000000-0000-4000-8000-000000000004", "taken", "request-1");
    expect(fetch.mock.calls[0]?.[0]).toBe("https://dofek.example/api/v1/supplement-occurrences/schedule%3A2026-08-12/events");
    expect(fetch.mock.calls[0]?.[1]?.headers).toMatchObject({ Authorization: "Bearer token", "Idempotency-Key": "request-1" });
  });
  it("surfaces HTTP status without swallowing conflicts", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(new Response(null, { status: 409 }));
    await expect(new DofekClient({ baseUrl: "https://dofek.example", accessToken: "token", fetch }).materialize("2026-08-12", "2026-08-18", "UTC", "request-2")).rejects.toEqual(expect.objectContaining({ status: 409 }));
  });
});
