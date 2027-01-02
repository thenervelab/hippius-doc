---
id: errors
title: Errors and Response Envelope
sidebar_label: Errors
slug: /hcfs/api/errors
---

# Errors and Response Envelope

Every HCFS JSON response is wrapped in a `NetworkResponse<T>` envelope with exactly three variants: `Success`, `Conflict`, and `Error`. The variant name is the outer JSON key.

## Envelope

### Success

```json
{ "Success": { /* endpoint-specific payload, see individual endpoint pages */ } }
```

### Error

```json
{
  "Error": {
    "error":   "<machine-readable code>",
    "message": "<human-readable explanation>"
  }
}
```

The `error` field is a stable string the client can switch on. `message` is intended for logs and UI; wording is not part of the API contract and may change.

### Conflict

Only returned by write endpoints when an optimistic-concurrency check fails. Carries the current server state so the client can re-reconcile without re-fetching:

```json
{
  "Conflict": {
    "error":                "conflict",
    "message":              "...",
    "current_revision_id":  [/* 32 bytes */],
    "current_revision_seq": 42
  }
}
```

Not every error uses the envelope. Some are a flat `{ "error": "...", "message": "..." }` (for example upload session and quota errors), so check for the envelope first and then the flat shape. A request body that does not parse, or misses a required field, gets a plain text body with status `400`, `415` or `422` and no `error` code.

## Status code catalog

| Status | Codes | Meaning |
|---|---|---|
| `400` | `invalid_manifest`, `invalid_signature`, `invalid_folder_hash`, `invalid_relative_path`, `invalid_file_id`, `invalid_user_id`, `stale_sequence`, `batch_too_large`, `offset_too_large`, `q_too_long`, `invalid_file_type`, `parsing_error`, `size_mismatch`, `bad_request`, `multipart_error`, `invalid_request`, `incomplete_upload` | The request fails validation: bad signature, a `folder_hash` that is not 16 hex characters, a path with `..`, `revision_seq` not above the current one, a batch over its cap, and so on |
| `401` | `unauthorized` | Missing, malformed, or rejected bearer token |
| `402` | `drive_quota_exceeded`, `zero_balance`, `insufficient_balance` | A Drive upload over your plan's storage (see [Drive plans](/use/console/billing#drive-plans)), or an S3 gateway upload without enough credits |
| `403` | `forbidden`, `chunk_rejected`, `account_suspended`, `account_read_only` | The token has no access to this drive, or the account is suspended or read-only |
| `404` | `not_found`, `file_not_found`, `session_not_found` | No such file, folder, or upload session |
| `409` | `conflict`, `upload_conflict` | `base_revision_id` does not match the current server revision. Read the state again and retry |
| `413` | `payload_too_large`, `chunk_too_large` | A request body, file part or chunk is over its limit |
| `429` | `download_limit_reached`, `rate_limited` | A download past your plan's [download limits](./download.md#download-limits). Wait for the number of seconds in `Retry-After` |
| `429` | `session_limit` | The drive already has too many open upload sessions |
| `500` | `database_error`, `internal_error`, `storage_inconsistency` | Server-side failure. Retry with backoff |
| `502`, `503` | `upstream_error`, `billing_unavailable`, `database_error` | Storage or billing did not answer. Retry with backoff |

Endpoint pages list any additional codes specific to their handler.

## Optimistic concurrency (409 / `Conflict`)

HCFS uses optimistic concurrency on every write that modifies a file: the client sends the `base_revision_id` it believed was current. The server compares it to the row's current revision and rejects mismatches with `409 Conflict`, returning the authoritative state in the envelope.

On `Conflict`:

1. Update the local representation with `current_revision_id` / `current_revision_seq`.
2. Re-run the sync classification to decide whether the local change and remote change can be merged, or whether the user must pick a winner.
3. Retry the write with the new `base_revision_id`.

New files send `base_revision_id = null`. If a file already exists at that `path_hash`, the server returns `409 conflict` — treat it as an unexpected-existing-file case and sync before retrying.

## Per-entry partial success

A few endpoints (e.g. [`/register_relative_paths`](./register-relative-paths.md), [`/rename_files`](./rename-files.md)) always return `200 Success` even when individual entries fail. Those endpoints include per-entry `errors` / `failures` arrays inside their success payload. Clients **must** inspect those arrays — HTTP status alone does not convey per-entry outcomes.

## Client policy recommendations

- Treat `401` / `403` / `404` as terminal; fix the request. The exception is `403 chunk_rejected` on a chunk upload: the session expired, so open a new one.
- Treat `409` as an expected sync event, not an error. Handle as above.
- Treat `500`, `502` and `503` as transient; back off and retry up to a small, bounded number of times.
- On `429`, wait for `Retry-After`. For `download_limit_reached` that can be hours, so do not retry in a loop.
- Treat unknown `error` codes as terminal and surface to logs — they indicate a server upgrade the client hasn't been updated for.
