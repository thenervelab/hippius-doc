---
id: download
title: GET /download/{ss58}/{folder_hash}/{file_id}
sidebar_label: GET /download
slug: /hcfs/api/download
---

# `GET /download/{ss58}/{folder_hash}/{file_id}`

Stream the stored ciphertext for one file, along with the metadata needed to drive a progress bar and to maintain the three-tree sync state.

## Authentication

`Authorization: Bearer <token>`. The token's resolved SS58 must match the `{ss58_address}` path segment. See [`auth.md`](./auth.md).

## Request

### Method and path

```
GET /download/{ss58_address}/{folder_hash}/{file_id}
```

### Path parameters

| Name | Format | Notes |
|---|---|---|
| `ss58_address` | string | Owner's SS58 address |
| `folder_hash` | 16-char hex | First 16 chars of `SHA-256(folder_label)` |
| `file_id` | 64-char hex | Hex encoding of `path_hash` (BLAKE3 of the relative path) |

### Headers

```
Authorization: Bearer <token>
Range:         bytes=<start>-<end>     # optional, for partial content
```

### Query parameters

None.

## Response — success

### Status

| Status | When |
|---|---|
| `200 OK` | Full blob returned |
| `206 Partial Content` | `Range:` header was honored |
| `416 Range Not Satisfiable` | The range starts past the end of the file. Empty body |

### Response headers

| Header | Meaning |
|---|---|
| `Content-Length` | **Ciphertext** bytes. Drives HTTP progress. May be omitted when the storage layer cannot report a length — clients must handle chunked transfer. |
| `X-Size-Bytes` | **Plaintext** bytes. Display this in the UI. |
| `X-Revision-Id` | 64-char hex — the file's current revision |
| `X-Revision-Seq` | u64 — monotonic revision sequence |
| `X-File-Id` | Echo of the URL's `{file_id}` |
| `X-Ss58-Address` | Echo of the URL's `{ss58_address}` |
| `X-Folder-Hash` | Echo of the URL's `{folder_hash}` |
| `Accept-Ranges` | `bytes` — partial-content is supported |
| `Content-Range` | Set on `206 Partial Content` responses |

### Body

Raw ciphertext bytes in the HCFS chunked wire format. See [`upload.md`](./upload.md#ciphertext-wire-format) for the framing layout and the per-chunk nonce derivation.

## Response — errors

Shared envelope shape in [`errors.md`](./errors.md).

| Status | `error` code | Cause |
|---|---|---|
| `400` | `invalid_file_id` | `file_id` is not valid 64-char hex |
| `401` | `unauthorized` | Missing / bad bearer token |
| `403` | `forbidden` | Token resolves to a different SS58 than the path |
| `404` | `not_found` | No file at this `(ss58_address, folder_hash, path_hash)` |
| `429` | `download_limit_reached`, `rate_limited` | Past a [download limit](#download-limits). Has a `Retry-After` header |
| `500` | `storage_inconsistency` | Metadata row exists but the ciphertext blob is missing — retry with backoff; re-surface to logs if persistent |

## Download limits

Drive limits how much can be downloaded, by the owner's [Drive plan](/use/console/billing#drive-plans). These are fair-use limits and can change.

| Plan | Bytes in any 24 hours | Downloads started per minute |
|---|---|---|
| Free | 50 GB | 1,000 |
| Starter | 500 GB | 2,000 |
| Plus | 1 TB | 3,000 |
| Max | 2 TB | 5,000 |
| Scale | 5 TB | 10,000 |

- Every download of your files counts against you, whoever makes it: you, a member of a shared drive, or someone with a share link.
- Share links stop at 80% of each limit. The rest is kept for you and your drive members.
- What counts is the bytes sent, so a resumed or `Range` download counts only its own part.
- Past a limit, the next download answers `429` with a `Retry-After` header in seconds. A download that is already running finishes.
  - `rate_limited`: the per-minute limit. Wait until the minute ends.
  - `download_limit_reached`: the 24-hour limit. The wait can be many hours.
- Uploading, listing and deleting are not affected. S3 [Object Storage](/use/quickstart) downloads don't count here; S3 has its own limits.

```json
{ "Error": { "error": "download_limit_reached", "message": "Too much has been downloaded from this account in the last 24 hours. Try again later." } }
```

## Example

```bash
curl -H "Authorization: Bearer $HIPPIUS_TOKEN" \
     -o "file.enc" \
     -D "headers.txt" \
     "$SERVER/download/$SS58/$FOLDER_HASH/$FILE_ID"

# Range request (resumable download)
curl -H "Authorization: Bearer $HIPPIUS_TOKEN" \
     -H "Range: bytes=1048576-" \
     -o "file.enc.part2" \
     "$SERVER/download/$SS58/$FOLDER_HASH/$FILE_ID"
```

## Notes

- To decrypt the returned bytes, you need the per-file `encryption_key` derived from the same mnemonic that was used to sign the upload.
- `Content-Length` and `X-Size-Bytes` differ because encryption adds framing overhead (24-byte base nonce + 4-byte count + 20 bytes per chunk). Use `X-Size-Bytes` for any user-facing file-size UI, and `Content-Length` only for HTTP transfer progress.
- The `file_id` is stable across revisions — only the content, `revision_id`, and `revision_seq` change.
