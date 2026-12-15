---
id: cli-and-api
title: DNS CLI & REST API Reference
sidebar_label: CLI & REST API
slug: /use/dns/cli-and-api
displayed_sidebar: docsSidebar
description: Manage authoritative DNS zones, records, offline-signed DNSSEC, BIND zonefiles, Cloudflare/Route 53 imports, and least-privilege ACME DNS-01 / Certbot automation with hippius dns and the /api/dns/ REST API.
---

Automate every Hippius Authoritative DNS operation from your terminal, CI/CD pipelines, Terraform scripts, ACME `DNS-01` renewal hooks, or autonomous AI agents via [`hippius dns`](/cli/usage) or the Management REST API under `https://api.hippius.com/api/dns/`.

---

## Authentication, PAT Scopes & Shared-Account Roles

Hippius Authoritative DNS enforces dedicated Personal Access Token (`hipc_pat_...`) scopes — **`dns`** (read and write) and **`dns:read`** (read-only) — alongside project-level [shared-account](/use/console/team) permissions (`"dns"` scope with `viewer`, `operator`, and `admin` roles).

- **Included in default CLI login:** `dns` is included in the default `hippius auth login` scope set alongside `billing`, `compute`, `read`, `registry`, and `storage`.
- **Least-privilege ACME `DNS-01` / Certbot tokens:** mint a narrow token carrying **only** `["dns"]` so TLS renewal hosts, Kubernetes `cert-manager` pods, or `ExternalDNS` controllers can create and delete `_acme-challenge` `TXT` records with **zero** access to Compute VMs, Confidential Sandboxes, Object Storage buckets, or Billing.
- **Bittensor hotkey authentication:** autonomous agents can also sign any `/api/dns/` request directly with `btauth/1` headers or mint a scoped `hipc_pat_...` via `btcli service key create --netuid 75` (see [Pay with Gamma](/use/pay-with-gamma)).
- **Shared accounts & projects:** pass `X-Hippius-Account: acct_...` to manage DNS zones inside an account or project shared with you.

### Mint a Least-Privilege `dns` Token

```bash
# Option A: Mint a dns-only PAT via hippius (ideal for Certbot, acme.sh, cert-manager, ExternalDNS)
hippius auth login --no-browser --scopes dns --label acme-dns01-bot

# Option B: Mint a read-only inventory & monitoring token
hippius auth login --no-browser --scopes dns:read --label dns-audit-readonly

# Option C: Programmatically mint a 90-day dns-only PAT via REST
curl -sS -X POST "https://api.hippius.com/api/auth/tokens/" \
  -H "Authorization: Token $HIPPIUS_OWNER_TOKEN" \
  -H "User-Agent: hippius-dns-token-setup/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "label": "certbot-dns01",
    "scopes": ["dns"],
    "expires_in_days": 90
  }'
```

### Permission Matrix (`/api/dns/`)

| Endpoint | Method | PAT Scope(s) | Shared-Account `dns` Role |
|---|---|---|---|
| `/api/dns/prices/` | `GET` | None (`AllowAny`, public) | Public |
| `/api/dns/targets/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/` | `POST` | `dns` | `admin` |
| `/api/dns/zones/<zone_id>/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/<zone_id>/` | `PATCH`, `DELETE` | `dns` | `admin` |
| `/api/dns/zones/<zone_id>/verify/` | `POST` | `dns` | `operator` |
| `/api/dns/zones/<zone_id>/scan/` | `POST` | `dns` | `operator` |
| `/api/dns/zones/<zone_id>/import/` | `POST` | `dns` | `operator` |
| `/api/dns/zones/<zone_id>/export/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/<zone_id>/import-provider/` | `POST` | `dns` | `admin` |
| `/api/dns/zones/<zone_id>/dnssec/` | `POST` | `dns` | `admin` |
| `/api/dns/zones/<zone_id>/analytics/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/<zone_id>/records/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/<zone_id>/records/` | `POST` | `dns` | `operator` |
| `/api/dns/zones/<zone_id>/records/<record_id>/` | `GET` | `dns:read`, `dns`, or `read` | `viewer` |
| `/api/dns/zones/<zone_id>/records/<record_id>/` | `PATCH`, `DELETE` | `dns` | `operator` |

---

## `hippius dns` CLI Reference

`hippius` emits structured JSON automatically when `stdout` is piped, in CI (`CI=1`), or when `AI_AGENT=1` or `--json` is set. Every write command supports `--dry-run`; commands that incur charges or delete resources require `--yes` outside an interactive terminal.

### Zones, Delegation & Analytics

```bash
# Public DNS Free vs Pro pricing catalog (requires no token)
hippius dns prices

# List attachable Hippius S3 buckets, Compute VMs, and App Engine CVMs
hippius dns targets

# List zones and free-zone quota usage
hippius dns zones list

# Claim a zone (auto-scans existing public DNS records by default; pass --no-scan to skip)
hippius dns zones create example.com --yes
hippius dns zones create example.com --tier pro --no-scan --yes

# Inspect a zone (assigned *.ns.hippiusdns.com pair, parent DS check, DNSSEC state)
hippius dns zones get dz_a1b2c3d4e5f6a7b8

# Preview or apply auto-scanned public DNS records on an existing zone
hippius dns zones scan dz_a1b2c3d4e5f6a7b8
hippius dns zones scan dz_a1b2c3d4e5f6a7b8 --apply --yes

# Verify registrar NS delegation (transitions pending_ns -> active)
hippius dns zones verify dz_a1b2c3d4e5f6a7b8

# Upgrade or downgrade zone tier (free | pro; Pro is $0/mo when CDN WAF is active)
hippius dns zones update dz_a1b2c3d4e5f6a7b8 --tier pro --yes

# Query 24h, 7d, or 30d authoritative analytics (totals, regional breakdown, QTYPEs)
hippius dns zones analytics dz_a1b2c3d4e5f6a7b8 --window 24h

# Delete a zone
hippius dns zones delete dz_a1b2c3d4e5f6a7b8 --yes
```

### Records & Hippius Native Targets

```bash
# List all records in a zone (or filter by --record-type and --query)
hippius dns records list dz_a1b2c3d4e5f6a7b8
hippius dns records list dz_a1b2c3d4e5f6a7b8 --record-type TXT --query _acme-challenge

# Read one record
hippius dns records get dz_a1b2c3d4e5f6a7b8 dr_1a2b3c4d5e6f7a8b

# Bind @ apex directly to a Hippius S3 bucket proxied through Hippius Edge CDN + WAF
hippius dns records create dz_a1b2c3d4e5f6a7b8 \
  --record-type ALIAS \
  --name @ \
  --target-s3-bucket marketing-site \
  --ttl 60 \
  --proxied

# Bind a subdomain directly to an App Engine CVM with Direct Hardware-Attested RA-TLS
hippius dns records create dz_a1b2c3d4e5f6a7b8 \
  --record-type A \
  --name enclave \
  --target-app app-4e5f6a7b \
  --target-mode direct_ratls \
  --ttl 60

# Publish a DANE TLSA record pinning the enclave's RA-TLS SPKI SHA-256
hippius dns records create dz_a1b2c3d4e5f6a7b8 \
  --record-type TLSA \
  --name _443._tcp.enclave \
  --content "3 1 1 e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" \
  --ttl 300

# Create an MX or TXT record
hippius dns records create dz_a1b2c3d4e5f6a7b8 --record-type MX --name @ --content mail.example.com --priority 10 --ttl 300
hippius dns records create dz_a1b2c3d4e5f6a7b8 --record-type TXT --name @ --content "v=spf1 include:_spf.example.net ~all" --ttl 300

# Update or delete a record (pass --proxied or --no-proxied to toggle Edge CDN + WAF)
hippius dns records update dz_a1b2c3d4e5f6a7b8 dr_1a2b3c4d5e6f7a8b --ttl 120 --proxied
hippius dns records delete dz_a1b2c3d4e5f6a7b8 dr_1a2b3c4d5e6f7a8b --yes
```

### Offline-Signed DNSSEC (`ECDSAP256SHA256`)

```bash
# Inspect current DNSSEC state and parent registrar DS record
hippius dns zones dnssec get dz_a1b2c3d4e5f6a7b8

# Enable 1-click offline-signed DNSSEC and print the registrar DS record (alg 13, SHA-256)
hippius dns zones dnssec update dz_a1b2c3d4e5f6a7b8 --enable --yes

# Disable DNSSEC (remove the DS record at your registrar first and wait for DS TTL expiry!)
hippius dns zones dnssec update dz_a1b2c3d4e5f6a7b8 --disable --yes
```

### BIND Zonefile Import & Export

```bash
# Preview parsed BIND zonefile records without changing the zone (default preview mode)
hippius dns zones import dz_a1b2c3d4e5f6a7b8 --file ./example.com.zone

# Apply the BIND zonefile import (add --replace-existing to overwrite matching records)
hippius dns zones import dz_a1b2c3d4e5f6a7b8 --file ./example.com.zone --apply --yes

# Export a zone as an RFC 1035 BIND zonefile (prints JSON/text or writes a new mode-0600 file)
hippius dns zones export dz_a1b2c3d4e5f6a7b8 --output-file ./exported.zone
```

For 1-click **Cloudflare** or **Amazon Route 53** API migration, use the Console migration wizard or `POST /api/dns/zones/<zone_id>/import-provider/` below.

---

## REST API Reference (`/api/dns/`) {#rest-api-reference}

Base URL: `https://api.hippius.com`  
Headers: `Authorization: Token <hipc_pat_...>` and a custom `User-Agent` header (default `Python-urllib` user agents are blocked at the edge with `403` error `1010`).

### 1. Public Pricing Catalog — `GET /api/dns/prices/`

Requires no authentication.

```json
{
  "ns_domain": "hippiusdns.com",
  "tiers": {
    "free": {
      "monthly_usd": "0.00",
      "unpaid_zones_limit": 3,
      "credited_zones_limit": 50,
      "credited_threshold_usd": "5.00",
      "max_records_per_zone": 200,
      "min_ttl": 60,
      "first_cdn_domain_free": true
    },
    "pro": {
      "monthly_usd": "5.00",
      "hourly_base_units": "6849315068493150",
      "included_with_waf": true,
      "max_records_per_zone": 5000,
      "min_ttl": 10,
      "features": ["analytics_30d", "health_check_failover", "geo_steering"]
    }
  }
}
```

### 2. List & Create Zones — `GET` / `POST /api/dns/zones/`

- **`GET /api/dns/zones/`** returns `{"zones": [ZoneDetail, ...], "quota": {"zones_used": 1, "free_zones_limit": 50}}`.
- **`POST /api/dns/zones/`** accepts `{"domain": "example.com", "auto_scan": true, "tier": "free" | "pro"}` (`3` free zones at `$0` on OAuth accounts or after `$1` on wallet/hotkey accounts; `$0` wallet/hotkey accounts receive `403 active_account_required` with `how_to_activate`) and returns `201 Created` with `ZoneDetail`:

```json
{
  "zone_id": "dz_a1b2c3d4e5f6a7b8",
  "domain": "example.com",
  "state": "pending_ns",
  "state_reason": "",
  "tier": "free",
  "effective_tier": "free",
  "pro_waived_by_waf": false,
  "nameservers": [
    "aria.ns.hippiusdns.com",
    "theo.ns.hippiusdns.com"
  ],
  "delegation": {
    "verified_at": null,
    "last_checked_at": "2026-12-13T01:20:00Z",
    "observed_nameservers": [],
    "parent_has_ds": false,
    "parent_ds_warning": null
  },
  "dnssec": {
    "enabled": false,
    "algorithm": 13,
    "key_tag": null,
    "digest_type": 2,
    "digest": null,
    "ds_record": null,
    "public_key_b64": null
  },
  "limits": {
    "max_records": 200,
    "min_ttl": 60
  },
  "record_count": 0,
  "proxied_count": 0,
  "cdn_zone_id": null,
  "created_at": "2026-12-13T01:20:00Z",
  "updated_at": "2026-12-13T01:20:00Z"
}
```

### 3. Get, Update Tier & Delete Zone — `GET` / `PATCH` / `DELETE /api/dns/zones/<zone_id>/`

- **`GET`** returns `ZoneDetail`.
- **`PATCH`** accepts `{"tier": "free" | "pro"}` and returns `ZoneDetail`.
- **`DELETE`** removes the zone (`204 No Content`) and withdraws it from the signed POP feed immediately.

### 4. Verify Registrar Delegation — `POST /api/dns/zones/<zone_id>/verify/`

Queries live authoritative NS delegation and parent TLD `DS` state for `domain`. When the observed nameserver set equals your zone's assigned `{ns_a, ns_b}` pair, transitions `state` from `pending_ns` to `active` and returns `ZoneDetail`.

### 5. Auto-Scan Public Records — `POST /api/dns/zones/<zone_id>/scan/`

Body: `{"mode": "preview" | "apply"}` -> returns `{"discovered": [...], "created_count": 4}`.

### 6. BIND Zonefile Import & Export — `POST .../import/` & `GET .../export/`

- **`POST /api/dns/zones/<zone_id>/import/`**: body `{"zonefile": "...", "mode": "preview" | "apply", "replace": false}` -> returns `{"records": [...], "created_count": 12, "skipped_count": 0}`.
- **`GET /api/dns/zones/<zone_id>/export/`**: returns `{"domain": "example.com", "zonefile": "$ORIGIN example.com.\n..."}`.

### 7. 1-Click Cloudflare & Route 53 Import — `POST /api/dns/zones/<zone_id>/import-provider/`

Request bodies on this endpoint are scrubbed from error telemetry (`SENSITIVE_BODY_PATHS`) and credentials are discarded immediately after the call completes:

```json
{
  "provider": "cloudflare",
  "credentials": {
    "api_token": "cf_readonly_dns_token"
  },
  "provider_zone_id": "",
  "mode": "preview"
}
```

For `"provider": "route53"`, pass `"credentials": {"access_key_id": "...", "secret_access_key": "...", "session_token": "..."}` and optional top-level `"provider_zone_id"` for the Route 53 hosted zone ID. Returns `{"records": [...], "created_count": 18, "skipped_count": 1}`.

### 8. Toggle Offline-Signed DNSSEC — `POST /api/dns/zones/<zone_id>/dnssec/`

Body: `{"enabled": true | false}` -> returns `ZoneDetail` populated with `dnssec.key_tag`, `dnssec.algorithm` (`13`), `dnssec.digest_type` (`2`), `dnssec.digest`, `dnssec.ds_record`, and `dnssec.public_key_b64`.

### 9. Zone Query Analytics — `GET /api/dns/zones/<zone_id>/analytics/?window=24h|7d|30d`

(`window=30d` requires DNS Pro or active CDN WAF on the zone.) Returns:

```json
{
  "window": "24h",
  "totals": {
    "queries": 48210,
    "nxdomain": 312,
    "proxied_queries": 41900
  },
  "by_region": [
    {"region": "EU", "queries": 34100},
    {"region": "OC", "queries": 14110}
  ],
  "by_qtype": [
    {"qtype": "A", "queries": 38900},
    {"qtype": "AAAA", "queries": 7400},
    {"qtype": "TXT", "queries": 1910}
  ],
  "series": []
}
```

### 10. Discover Hippius Native Targets — `GET /api/dns/targets/`

Returns `{"s3_buckets": [...], "vms": [...], "app_engine_apps": [...]}` for 1-click `hippius_target` binding.

### 11. Manage DNS Records — `/api/dns/zones/<zone_id>/records/[<record_id>/]`

- **`GET /api/dns/zones/<zone_id>/records/`** — list records in the zone.
- **`POST /api/dns/zones/<zone_id>/records/`** — create a record (`type` in `A`, `AAAA`, `CNAME`, `ALIAS`, `MX`, `TXT`, `SRV`, `CAA`, `NS`, `TLSA`).
- **`GET / PATCH / DELETE /api/dns/zones/<zone_id>/records/<record_id>/`** — inspect, modify, or delete a record.

Record response object:

```json
{
  "record_id": "dr_1a2b3c4d5e6f7a8b",
  "type": "A",
  "name": "@",
  "fqdn": "example.com",
  "content": "203.0.113.10",
  "ttl": 300,
  "priority": null,
  "proxied": false,
  "comment": "Primary API origin",
  "hippius_target": null,
  "failover": null,
  "geo_Pool": null,
  "active_content": "203.0.113.10",
  "created_at": "2026-12-13T01:20:00Z",
  "updated_at": "2026-12-13T01:20:00Z"
}
```

---

## Certbot / ACME `DNS-01` Hook Example

While records with `"proxied": true` receive automatic TLS certificates on the Hippius Edge with zero configuration, `DNS Only` workloads (such as wildcard certificates on internal servers, mail exchangers, or Direct RA-TLS hosts) can automate ACME `DNS-01` challenges safely with a least-privilege `dns`-scoped token:

```bash
#!/usr/bin/env bash
# certbot --manual --preferred-challenges dns \
#   --manual-auth-hook ./hippius-dns01-auth.sh \
#   --manual-cleanup-hook ./hippius-dns01-cleanup.sh \
#   -d "*.example.com" -d "example.com"
set -euo pipefail

: "${HIPPIUS_DNS_PAT:?Set HIPPIUS_DNS_PAT to a least-privilege dns-scoped hipc_pat_...}"
: "${HIPPIUS_DNS_ZONE_ID:?Set HIPPIUS_DNS_ZONE_ID (e.g. dz_a1b2c3d4e5f6a7b8)}"

SUBNAME="_acme-challenge"
if [[ "${CERTBOT_DOMAIN}" != "example.com" ]]; then
  SUBNAME="_acme-challenge.${CERTBOT_DOMAIN%.example.com}"
fi

RECORD_ID=$(
  curl -fsSL -X POST "https://api.hippius.com/api/dns/zones/${HIPPIUS_DNS_ZONE_ID}/records/" \
    -H "Authorization: Token ${HIPPIUS_DNS_PAT}" \
    -H "User-Agent: certbot-hippius-dns01/1.0" \
    -H "Content-Type: application/json" \
    -d "{\"type\":\"TXT\",\"name\":\"${SUBNAME}\",\"content\":\"${CERTBOT_VALIDATION}\",\"ttl\":60}" \
  | jq -r '.record_id'
)

# Append so multi-SAN runs (-d "*.example.com" -d "example.com") retain every challenge ID
printf '%s\n' "${RECORD_ID}" >> "/tmp/certbot-hippius-${CERTBOT_DOMAIN}.ids"
sleep 10
```

Cleanup hook (`hippius-dns01-cleanup.sh`):

```bash
#!/usr/bin/env bash
set -euo pipefail

ID_FILE="/tmp/certbot-hippius-${CERTBOT_DOMAIN}.ids"
if [[ -f "${ID_FILE}" ]]; then
  while IFS= read -r RECORD_ID; do
    [[ -z "${RECORD_ID}" ]] && continue
    curl -fsSL -X DELETE "https://api.hippius.com/api/dns/zones/${HIPPIUS_DNS_ZONE_ID}/records/${RECORD_ID}/" \
      -H "Authorization: Token ${HIPPIUS_DNS_PAT}" \
      -H "User-Agent: certbot-hippius-dns01/1.0"
  done < "${ID_FILE}"
  rm -f "${ID_FILE}"
fi
```
