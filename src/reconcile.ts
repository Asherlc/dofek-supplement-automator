import type { DofekClient } from "./dofek-client.js";
export interface ReconciliationWindow { startDate: string; endDate: string; timezone: string; idempotencyKey: string; }
export async function reconcile(client: DofekClient, window: ReconciliationWindow) { await client.materialize(window.startDate, window.endDate, window.timezone, window.idempotencyKey); return client.listOccurrences(window.startDate, window.endDate); }
