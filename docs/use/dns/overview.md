---
id: overview
title: Hippius Authoritative DNS
sidebar_label: Overview
slug: /use/dns
displayed_sidebar: docsSidebar
description: Authoritative DNS on hippiusdns.com — 64-pair anti-hijacking nameserver delegation, apex ALIAS flattening with native GeoDNS, zero-secret edge architecture with offline control-plane ECDSA P-256 DNSSEC signing, 1-click CDN + WAF proxy, hardware-attested RA-TLS routing for App Engine CVMs, and Free vs DNS Pro plans.
---

Hippius Authoritative DNS (`hippiusdns.com`) hosts your domain's DNS zone on globally distributed authoritative edge nodes and connects your apex and subdomains directly to Hippius Object Storage buckets, Confidential VMs, App Engine enclaves, or any external IPv4/IPv6 origin.

Point two assigned `*.ns.hippiusdns.com` nameservers at your registrar and manage everything else — apex `ALIAS` flattening, zero-click TLS certificates, CDN + WAF edge proxying, hardware-attested RA-TLS passthrough, and 1-click offline-signed DNSSEC — from the [Hippius Console](https://console.hippius.com/dashboard/dns), [`hippius dns`](/use/dns/cli-and-api), or the [`/api/dns/` REST API](/use/dns/cli-and-api#rest-api-reference).

## Key Capabilities

- **Point two nameservers and go:** eliminate three-record CNAME/DCV validation loops and broken apex routing. Once your registrar delegates to your two assigned `*.ns.hippiusdns.com` nameservers, TLS certificate issuance (`DNS-01`), apex flattening, and CDN custom-hostname binding happen automatically.
- **64-pair anti-hijacking delegation:** every zone claim receives a unique `(ns_a, ns_b)` pair drawn from 64 possible combinations across two independent 8-host pools, and edge POPs never answer for unverified zones.
- **Zero-secret edge POPs & offline DNSSEC signing:** authoritative DNS edge nodes hold zero database credentials, zero TLS private keys, and zero DNSSEC signing keys. All `ECDSAP256SHA256` (`alg 13`) `RRSIG` and `NSEC` records — including regional GeoDNS signatures — are pre-computed offline in the control plane and delivered in an Ed25519-signed feed.
- **Apex `ALIAS` flattening with native GeoDNS:** route your root domain (`@`) directly to an S3 bucket, CDN zone, or external hostname while remaining RFC-compliant alongside `SOA`, `NS`, `MX`, and `TXT` records.
- **Confidential-compute native targets:** bind records in one click to Hippius S3 buckets, Compute VMs, or App Engine Confidential VMs — choosing per record between **Edge Protected (`CDN + WAF`)** and **Direct Hardware-Attested RA-TLS (`DNS Only` + optional DANE `TLSA`)** so AMD SEV-SNP `channel_bound: true` attestation remains unbroken end to end.

---

## 64-Pair Anti-Hijacking Nameserver Architecture

When two tenants claim the same domain before registrar cutover, shared nameserver pools on conventional DNS hosts allow an attacker who pre-creates a zone to hijack resolution the instant the victim updates their registrar. Hippius prevents pre-claim domain hijacking through two structural invariants:

1. **Unique `(ns_a, ns_b)` pair assignment across 64 combinations:**
   - **Pool A (8 nameservers):** `aria`, `lara`, `maya`, `nora`, `clea`, `iris`, `jade`, `lina` (`.ns.hippiusdns.com`)
   - **Pool B (8 nameservers):** `theo`, `leo`, `hugo`, `enzo`, `axel`, `noah`, `liam`, `milo` (`.ns.hippiusdns.com`)

   Every zone claim on a domain receives a `(ns_a, ns_b)` pair that is unique across all non-deleted claims for that domain.

2. **Strict `active`-only zone emission (`REFUSED` before delegation):**
   Zones start in `pending_ns` state and transition to `active` only after live delegation verification confirms that the parent TLD / authoritative registry delegates to your exact `{ns_a, ns_b}` pair (`POST /api/dns/zones/<zone_id>/verify/` or automatic background verification). Zones in `pending_ns`, `suspended`, or `deleted` state are **never** emitted into the edge POP feed. Queries for unverified or unknown zones receive `REFUSED` (`RCODE 5`), preventing lame-delegation cache poisoning and pre-claim hijacking.

---

## Zero-Secret Edge POPs & Offline Control-Plane DNSSEC

Hippius separates authoritative packet serving from cryptographic key custody so that edge DNS points of presence (POPs) operate as untrusted, zero-secret responders:

- **Zero keys on edge nodes:** each DNS POP holds only a revocable node feed token and a 32-byte Ed25519 public key used to verify signed zone feed snapshots (with monotonic anti-rollback revision enforcement). Edge POPs hold **zero** database, Object Storage, TLS, or DNSSEC private keys.
- **Offline ECDSA P-256 pre-signing (`ECDSAP256SHA256`, Algorithm `13`):** when you enable 1-click DNSSEC on a zone, the Hippius control plane generates an RFC 6605 `ECDSAP256SHA256` key (encrypted at rest), computes your registrar `DS` record (`digest_type = 2`, SHA-256), and pre-signs canonical `DNSKEY`, `NSEC`, and `RRSIG` records — including per-region `regional_rrsigs` for GeoDNS-steered `proxied: true` records. Edge POPs serve pre-signed RRsets and `RRSIG` signatures straight from memory without ever touching a signing key.
- **Wire-level amplification & abuse hardening:** authoritative nodes drop unsolicited `QR=1` response packets, answer `QTYPE=ANY` with RFC 8482 `HINFO "RFC8482" ""`, refuse `AXFR`/`IXFR` zone transfers, enforce per-subnet (`/24` IPv4, `/56` IPv6) Response Rate Limiting (RRL with `TC=1` slip), cap EDNS0 UDP payloads at `1232` bytes (RFC 8900), and preserve `0x20` query-name casing. The DNS engine is written in Rust with `unsafe` code forbidden.

---

## Supported Record Types

| Type | Apex (`@`) Allowed | Edge Proxy (`proxied: true`) | Format & Notes |
|---|---|---|---|
| `A` | Yes | Yes | Global unicast IPv4 address (for example `203.0.113.10`). Non-global IPs are refused when `proxied: true` or when health-check failover is enabled. |
| `AAAA` | Yes | Yes | Global unicast IPv6 address (for example `2001:db8::1`). |
| `CNAME` | Subdomains only | Yes | Canonical target hostname (use `ALIAS` at `@`). |
| `ALIAS` | Yes (and subdomains) | Yes | Flattened server-side into global `A` / `AAAA` answers (or regional GeoDNS edge pool IPs when `proxied: true`). Coexists cleanly with `SOA`, `NS`, `MX`, and `TXT` at `@`. |
| `MX` | Yes | No (`DNS Only`) | Mail exchange hostname plus integer `priority` (`0..65535`). |
| `TXT` | Yes | No (`DNS Only`) | Arbitrary verification, SPF, DKIM, DMARC, or `_acme-challenge` strings; automatically split into RFC 1035 255-byte `<character-string>` wire chunks. |
| `SRV` | Yes / `_service._proto` | No (`DNS Only`) | Service location record (`"<priority> <weight> <port> <target>"`, or `priority` + `"<weight> <port> <target>"`). |
| `CAA` | Yes | No (`DNS Only`) | Certification Authority Authorization (`"<flags> <tag> <value>"`, for example `0 issue letsencrypt.org`). |
| `NS` | Subdomains only | No (`DNS Only`) | Delegate a child subdomain (for example `sub.example.com`) to external nameservers. |
| `TLSA` | `_port._proto` | No (`DNS Only`) | RFC 6698 DANE TLS certificate / SPKI association (`"<usage> <selector> <matching_type> <hex_data>"`), ideal for pinning [App Engine RA-TLS](/use/dns/proxy-and-targets#app-engine-confidential-vms) keys under DNSSEC. |

:::info SSRF & DNS-Rebinding Guardrails
Hippius reserves internal and platform zones (`hippius.com`, `hippius.network`, `hipcdn.net`, `hippiusdns.com`, `hippicode.com`, `localhost`, `arpa`, `.local`, `.internal`, `.onion`, and public suffixes/TLDs). Non-global IP addresses — RFC 1918 private ranges, loopback, link-local (`169.254.0.0/16`), CGNAT (`100.64.0.0/10`), and IPv6 ULA/link-local — are rejected as `proxied: true` HTTP origins, flattened `ALIAS` targets, and health-check failover endpoints.
:::

---

## Plans & Pricing

Inspect live catalog values anytime without authentication at `GET https://api.hippius.com/api/dns/prices/`.

| Feature | DNS Free | DNS Pro |
|---|---|---|
| **Monthly price** | **`$0 / mo`** | **`$5 / mo` per zone** *(billed hourly from balance; **`1` zone included in [Hippius Pro (`$10/mo`)](/use/console/billing#free-starter-allowance)**, and **`$0 / mo` — included free when [CDN WAF](/use/cdn/firewall) is active** on the zone)* |
| **Zone quota** | Up to **3 zones** (*`$0` on Google/GitHub/Apple OAuth sign-in, or after your first `$1` payment on wallet/hotkey accounts*; **50 zones** on accounts with `>= $5.00` settled real payments) | Unlimited Pro zones (billed per zone from account balance) |
| **Records per zone** | **200** records | **5,000** records |
| **Minimum TTL** | `60` seconds | `10` seconds |
| **64-pair `*.ns.hippiusdns.com` delegation** | Included | Included |
| **Apex `ALIAS` flattening & GeoDNS** | Included | Included |
| **1-click offline-signed DNSSEC (`ECDSAP256SHA256`)** | Included | Included |
| **1-click Edge Proxy (`CDN + WAF`) & Native Targets** | Included | Included |
| **CDN custom domain perk** | **1st [CDN](/use/cdn) custom domain free (`$0 / mo`)** *(custom CDN domains require the public exposure gate: `$5` paid or `$1` + 7d age)* | **1st [CDN](/use/cdn) custom domain free (`$0 / mo`)** |
| **REST API, `dns` PAT scopes & `hippius dns` CLI** | Included | Included |
| **Query analytics window** | `24h` & `7d` | **`24h`, `7d` & `30d`** regional and QTYPE breakdown |
| **Active health-check failover (`A` / `AAAA`)** | — | **Included** (automatic primary-to-backup failover on HTTPS/HTTP health check) |
| **Custom GeoDNS pool steering** | Automatic Edge GeoDNS on `proxied` records | **Included** (per-record custom geo-steering) |

---

## Next Steps

- [Quickstart & Migration Guide](/use/dns/quickstart) — migrate from Cloudflare, Amazon Route 53, or any BIND registrar with zero downtime and safe DNSSEC cutover.
- [Edge Proxy & Hippius Native Targets](/use/dns/proxy-and-targets) — connect S3 buckets, Compute VMs, and App Engine Confidential VMs (Direct RA-TLS vs Edge Protected CDN + WAF).
- [CLI & REST API Reference](/use/dns/cli-and-api) — automate zones, records, BIND zonefiles, and least-privilege ACME `DNS-01` tokens via `hippius dns` and `/api/dns/`.
