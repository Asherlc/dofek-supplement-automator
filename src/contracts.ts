import { z } from "zod";

export const doseStatusSchema = z.enum(["planned", "taken", "skipped", "unknown"]);
export const doseOccurrenceSchema = z.object({
  occurrence_key: z.string().min(1),
  schedule_id: z.string().uuid(),
  definition_id: z.string().uuid(),
  supplement_name: z.string(),
  scheduled_date: z.string(),
  current_event_id: z.string().uuid(),
  status: doseStatusSchema,
});
export const occurrencesResponseSchema = z.object({ occurrences: z.array(doseOccurrenceSchema) });
export const scheduleSchema = z.object({ id: z.string().uuid(), sort_order: z.number().int() });
export type DoseOccurrence = z.infer<typeof doseOccurrenceSchema>;
export type Schedule = z.infer<typeof scheduleSchema>;
