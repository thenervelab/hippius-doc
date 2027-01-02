---
id: auth
title: Authentication
sidebar_label: Authentication
slug: /hcfs/api/auth
---

# Authentication

Every authenticated HCFS endpoint requires a bearer token. The server resolves it to a Substrate SS58 address and enforces that the URL's `{ss58_address}` segment matches the resolved identity.

## Header

```
Authorization: Bearer <token>
```

The token is your Hippius API token. With a Google, GitHub or Apple sign-in, copy it from console [Settings](/use/console/settings#api-token). Your account address is not a token: sending it as one answers `401 unauthorized`.

Your account address (SS58, starts with `5`) goes in the URL or the request body. The console Billing page shows it under **Convert balance**. From a terminal, it is `substrate_address` in the answer of `hippius api GET /user-profile/ --reveal`.

## Identity binding

Most endpoints embed the user's SS58 in the path:

```
GET  /get_state/{ss58_address}/{folder_hash}
POST /register_relative_paths/{ss58_address}/{folder_hash}
```

The server rejects a request where the token's resolved SS58 does not match the path segment and has no access to that drive. This prevents one valid user from probing another user's namespace by guessing path parameters.

## Response behaviour

| Status | Condition |
|---|---|
| 200-family | Token valid, identity matches path |
| 401 `unauthorized` | Missing, malformed, or rejected token |
| 403 `forbidden` | Token valid, but resolved SS58 does not match the URL's `{ss58_address}` segment and has no access to that drive (shared drive members do) |

See [`errors.md`](./errors.md) for the full error envelope shape.

## Unauthenticated endpoints

| Path | Notes |
|---|---|
| `GET /health`, `/healthz`, `/readyz` | Liveness / readiness probes |

Other endpoints take a bearer token unless their page says otherwise.
