import { doseOccurrenceSchema, occurrencesResponseSchema, scheduleSchema, type DoseOccurrence, type Schedule } from "./contracts.js";

export interface DofekClientOptions { baseUrl: string; accessToken: string; fetch?: typeof globalThis.fetch; }
export class DofekApiError extends Error { constructor(readonly status: number, message: string) { super(message); this.name = "DofekApiError"; } }

export class DofekClient {
  readonly #baseUrl: string;
  readonly #accessToken: string;
  readonly #fetch: typeof globalThis.fetch;
  constructor(options: DofekClientOptions) { this.#baseUrl = options.baseUrl.replace(/\/$/, ""); this.#accessToken = options.accessToken; this.#fetch = options.fetch ?? globalThis.fetch; }
  async listSchedules(): Promise<Schedule[]> { return scheduleSchema.array().parse(await this.#request("/api/v1/supplement-schedules")); }
  async listOccurrences(startDate: string, endDate: string): Promise<DoseOccurrence[]> { const query = new URLSearchParams({ start_date: startDate, end_date: endDate }); return occurrencesResponseSchema.parse(await this.#request(`/api/v1/supplement-occurrences?${query}`)).occurrences; }
  async materialize(startDate: string, endDate: string, timezone: string, idempotencyKey: string): Promise<void> { await this.#request("/api/v1/supplement-occurrences/materialize", { method: "POST", headers: { "Idempotency-Key": idempotencyKey }, body: JSON.stringify({ start_date: startDate, end_date: endDate, timezone }) }); }
  async recordDose(key: string, expectedCurrentEventId: string, status: "taken" | "skipped", idempotencyKey: string): Promise<DoseOccurrence> { return doseOccurrenceSchema.parse(await this.#request(`/api/v1/supplement-occurrences/${encodeURIComponent(key)}/events`, { method: "POST", headers: { "Idempotency-Key": idempotencyKey }, body: JSON.stringify({ expected_current_event_id: expectedCurrentEventId, status }) })); }
  async #request(path: string, init: RequestInit = {}): Promise<unknown> { const response = await this.#fetch(`${this.#baseUrl}${path}`, { ...init, headers: { Accept: "application/json", Authorization: `Bearer ${this.#accessToken}`, "Content-Type": "application/json", ...init.headers } }); if (!response.ok) throw new DofekApiError(response.status, `Dofek API request failed with HTTP ${response.status}`); return response.status === 204 ? undefined : response.json(); }
}
