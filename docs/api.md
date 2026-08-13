# Dofek API contract

The automator uses Dofek as its resource server. OAuth authorization-code flow
with S256 PKCE supplies user-scoped access tokens. Required scopes are
`supplements:read`, `supplements:write`, `dose-events:write`, and `nutrition:read`.

```text
GET  /api/v1/supplement-schedules
GET  /api/v1/supplement-occurrences?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
POST /api/v1/supplement-occurrences/materialize
POST /api/v1/supplement-occurrences/{occurrenceKey}/events
```

Writes require `Idempotency-Key`. Dose writes include
`expected_current_event_id` and append a successor; stale leaves return `409`.
Only the current explicitly `taken` leaf enters Dofek's canonical nutrition
projection. Webhooks are signed invalidation hints; polling remains correctness.
