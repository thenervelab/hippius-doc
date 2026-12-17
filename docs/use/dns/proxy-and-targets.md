---
id: proxy-and-targets
title: Edge Proxy & Hippius Native Targets
sidebar_label: Edge Proxy & Native Targets
slug: /use/dns/proxy-and-targets
displayed_sidebar: docsSidebar
description: Toggle 1-click Edge Proxied (CDN + WAF) with automatic zero-click DNS-01 TLS certificates and apex GeoDNS, or bind records directly to Hippius S3 Buckets, Compute VMs, and App Engine Confidential VMs (Direct Hardware-Attested RA-TLS vs Edge Protected CDN + WAF).
---

Every eligible record (`A`, `AAAA`, `CNAME`, and `ALIAS`) in a Hippius DNS zone can operate either as **DNS Only** (`"proxied": false`, returning your origin's IP or target directly) or **Edge Proxied** (`"proxied": true`, routing HTTP/HTTPS visitors through the [Hippius CDN](/use/cdn) and optional [WAF](/use/cdn/firewall)).

In addition to arbitrary IPv4/IPv6 addresses and external hostnames, you can bind records in one click to **Hippius Native Targets** discovered from your account (`GET /api/dns/targets/`): Object Storage S3 buckets, Confidential Compute VMs, and App Engine Confidential VMs.

---

## 1-Click Edge Proxied (`CDN + WAF`)

Enabling `"proxied": true` on an `A`, `AAAA`, `CNAME`, or apex `ALIAS` record activates three capabilities automatically without manual CNAME or DCV validation records:

- **Zero-click `DNS-01` TLS certificates:** because your domain is authoritative on `hippiusdns.com`, Hippius answers ACME `DNS-01` challenges automatically on your zone and provisions, renews, and Staple-serves TLS certificates across all edge cache nodes with zero manual `_acme-challenge` record management.
- **Native apex GeoDNS & offline regional DNSSEC:** visitors querying your root domain (`@`) or proxied subdomains receive the nearest healthy regional cache pool IP (`EU`, `OC`, or `DEFAULT`). When DNSSEC is enabled on the zone, the control plane pre-computes distinct `regional_rrsigs` for every regional pool so GeoDNS answers validate cleanly under DNSSEC everywhere.
- **1st CDN custom domain free & WAF Pro waiver:** zones hosted on Hippius Authoritative DNS receive their **first CDN custom domain free (`$0 / mo`)**. Enabling [CDN WAF](/use/cdn/firewall) (Standard or Advanced) on a zone also includes **DNS Pro at `$0 / mo`** (`pro_waived_by_waf: true`).

:::warning SSRF Protection on Proxied Origins & Flattened Targets
When `"proxied": true` is enabled (or when an `ALIAS` target is flattened), Hippius validates that the origin resolves exclusively to global unicast IPs. Private RFC 1918 addresses, loopback, link-local (`169.254.0.0/16`), CGNAT (`100.64.0.0/10`), and IPv6 ULA/link-local addresses are refused.
:::

---

## Hippius Native Targets (`hippius_target`)

Query `GET https://api.hippius.com/api/dns/targets/` (or open the **Target** picker when creating a record in the [Console](https://console.hippius.com/dashboard/dns)) to list your account's attachable resources:

```json
{
  "s3_buckets": [
    {"name": "marketing-site"}
  ],
  "vms": [
    {"vm_id": "vm-8a9b0c1d", "name": "api-gateway", "public_ip": "203.0.113.42"}
  ],
  "app_engine_apps": [
    {"vm_id": "app-4e5f6a7b", "name": "enclave-signer", "public_ip": "198.51.100.77", "tls_port": 443}
  ]
}
```

### 1. Hippius S3 Buckets (`kind: "s3_bucket"`)

Bind `@` (apex) or any subdomain (such as `assets.example.com` or `www.example.com`) directly to a Hippius Object Storage bucket for instant custom-domain static site hosting, single-page applications, or public asset delivery through the CDN:

```bash
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/records/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-targets/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "ALIAS",
    "name": "@",
    "content": "marketing-site.s3.hippius.com",
    "ttl": 60,
    "proxied": true,
    "hippius_target": {
      "kind": "s3_bucket",
      "bucket_name": "marketing-site"
    }
  }'
```

See [Host a static site or single-page app](/use/cdn#host-a-static-site-or-single-page-app) for index-document, SPA fallback, and CORS settings on the backing CDN zone.

### 2. Compute VMs (`kind: "compute_vm"`)

Attach a [Confidential Virtual Machine](/use/virtual-machines) with a public IPv4 address in either of two modes:

- **`"mode": "dns_only"` (`"proxied": false`):** publishes the VM's public IP directly in DNS — required for non-HTTP protocols (SSH on port `22`, custom TCP/UDP services, WireGuard, or self-terminated TLS).
- **`"mode": "proxied"` (`"proxied": true`):** fronts your VM's HTTP/HTTPS service with Hippius Edge CDN caching, automatic zero-click TLS certificates, rate limiting, and optional WAF rules.

```bash
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/records/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-targets/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "A",
    "name": "vm-api",
    "content": "203.0.113.42",
    "ttl": 60,
    "proxied": true,
    "hippius_target": {
      "kind": "compute_vm",
      "vm_id": "vm-8a9b0c1d",
      "mode": "proxied"
    }
  }'
```

### 3. App Engine Confidential VMs (`kind: "app_engine"`) {#app-engine-confidential-vms}

[App Engine Confidential VMs](/use/compute/app-engine) boot a digest-pinned `docker-compose.yaml` inside a sealed AMD SEV-SNP enclave whose launch measurement binds the compose SHA-256 and exposes hardware-attested Remote Attestation TLS (RA-TLS).

Because terminating TLS at *any* edge proxy breaks the direct cryptographic binding between a client's TLS 1.3 handshake and the guest enclave's SEV-SNP hardware report, Hippius DNS gives you an explicit per-subdomain choice between two security architectures:

| Property | Mode A: Direct Hardware-Attested RA-TLS (`"mode": "direct_ratls"`) | Mode B: Edge Protected (`"mode": "proxied"`) |
|---|---|---|
| **DNS Proxy State** | `DNS Only` (`"proxied": false`) | `Edge Proxied` (`"proxied": true`, CDN + WAF) |
| **Where TLS Terminates** | **Inside the guest AMD SEV-SNP CVM** | **Inside confidential edge cache nodes** |
| **End-to-End SEV-SNP Channel Binding** | **Preserved (`channel_bound: true`)** — clients running [`hippius compute app-engine verify --url tls://...`](/use/compute/app-engine/verify) verify that the exact TLS 1.3 server SPKI is bound in the chip-signed `REPORT_DATA` | **Not channel-bound end-to-end** — edge nodes terminate outer visitor TLS before forwarding to origin |
| **DANE `TLSA` Key Pinning** | **Supported** — publish `_443._tcp.<subname>` (`TLSA 3 1 1 <ratls_spki_sha256>`) signed by offline DNSSEC | Not applicable (edge serves standard WebPKI CA certificate) |
| **Edge Caching, DDoS Rate Limits & WAF** | Handled directly by the guest enclave | **Full Hippius CDN caching + WAF rules & rate limits** |
| **Best For** | Verifiable enclave APIs, key signers, zero-knowledge AI inference, and `hippius` / SDK clients verifying `channel_bound: true` | Public browser frontends and web apps that prioritize WebPKI certificates, edge caching, and WAF filtering |

:::tip Hybrid Split-Subdomain Pattern
Most confidential applications combine both modes inside the same zone:
- Serve the public web UI on `@` or `app.example.com` with **`mode: "proxied"`** (S3 bucket or App Engine behind Edge CDN + WAF).
- Expose the verifiable enclave API on `enclave.example.com` with **`mode: "direct_ratls"`** (`DNS Only` + DNSSEC-signed `TLSA`) so browsers, SDKs, and auditors running `hippius compute app-engine verify` preserve unbroken end-to-end AMD SEV-SNP attestation (`channel_bound: true`).
:::

#### Example: Direct Hardware-Attested RA-TLS + DNSSEC `TLSA` Pin

```bash
# 1. Point enclave.example.com directly at the App Engine CVM (DNS Only, Direct RA-TLS)
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/records/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-targets/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "A",
    "name": "enclave",
    "content": "198.51.100.77",
    "ttl": 60,
    "proxied": false,
    "hippius_target": {
      "kind": "app_engine",
      "vm_id": "app-4e5f6a7b",
      "mode": "direct_ratls"
    }
  }'

# 2. Optional: pin the enclave RA-TLS SubjectPublicKeyInfo SHA-256 in DNSSEC via DANE TLSA (3 1 1)
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/records/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-targets/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "TLSA",
    "name": "_443._tcp.enclave",
    "content": "3 1 1 e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    "ttl": 300
  }'
```

---

## DNS Pro: Active Health-Check Failover & Custom Geo-Steering

Zones on **DNS Pro** (`$5 / mo`, or `$0 / mo` when CDN WAF is active) unlock sub-minute `10s` TTLs, 30-day analytics, custom GeoDNS steering, and active primary/backup failover on `DNS Only` `A` and `AAAA` records:

```bash
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/records/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-failover/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "A",
    "name": "rpc",
    "content": "203.0.113.10",
    "ttl": 10,
    "proxied": false,
    "failover": {
      "enabled": true,
      "backup_content": "198.51.100.99",
      "check_url": "https://203.0.113.10/health"
    }
  }'
```

When `check_url` fails consecutive health probes, the control plane updates `active_content` to `backup_content`, re-signs the RRset if DNSSEC is enabled, and pushes a new signed feed revision to all DNS POPs automatically. Both `content`, `backup_content`, and `check_url` must target global unicast endpoints.
