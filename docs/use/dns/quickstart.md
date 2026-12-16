---
id: quickstart
title: DNS Quickstart & Zero-Downtime Migration
sidebar_label: Quickstart & Migration
slug: /use/dns/quickstart
displayed_sidebar: docsSidebar
description: Migrate a domain to Hippius Authoritative DNS (hippiusdns.com) in four steps — auto-scan, BIND import, or 1-click Cloudflare and Route 53 import, safe parent DS record check, registrar nameserver switch, and 1-click offline-signed DNSSEC.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Migrating an existing production domain to Hippius Authoritative DNS (`hippiusdns.com`) requires zero downtime when you populate records before switching nameservers at your registrar.

Follow the four steps below in the [Hippius Console](https://console.hippius.com/dashboard/dns), with [`hippius dns`](/use/dns/cli-and-api), or via the [`/api/dns/` REST API](/use/dns/cli-and-api#rest-api-reference).

---

## Step 1: Add Your Domain & Import Records

When you create a zone (`state: "pending_ns"`), Hippius assigns a unique two-nameserver pair from `*.ns.hippiusdns.com` (for example `aria.ns.hippiusdns.com` and `theo.ns.hippiusdns.com`). Up to **3 DNS Free zones** are included at `$0` on Google/GitHub/Apple OAuth accounts and after your first `$1` payment (`x402` USDC on Base or SN75 Gamma) on wallet/hotkey accounts (`50` free zones at `$5+` settled credits; **Hippius Pro `$10/mo`** includes `1` DNS Pro zone). While the zone is in `pending_ns`, you can inspect, edit, and stage every DNS record safely before any live traffic shifts.

Choose any of the three ways below to populate your records:

<Tabs groupId="dns-import-method">
<TabItem value="autoscan" label="Auto-Scan / Console" default>

1. Open **[Console -> DNS](https://console.hippius.com/dashboard/dns)** and click **Add zone**.
2. Enter your root domain (for example `example.com`), keep **Auto-scan existing records** enabled (`"auto_scan": true`), and select **DNS Free** (`$0/mo`) or **DNS Pro** (`$5/mo`, waived automatically when [CDN WAF](/use/cdn/firewall) is active).
3. Review the discovered records (`@`, `www`, `MX`, `TXT` SPF/DMARC, `CAA`, and common subdomains) and add any custom internal or application subdomains that public discovery cannot guess.

```bash
# Equivalent REST API call (auto-scans common records on creation)
curl -sS -X POST "https://api.hippius.com/api/dns/zones/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d '{"domain": "example.com", "auto_scan": true, "tier": "free"}'
```

</TabItem>
<TabItem value="bind" label="BIND Zonefile Import">

Export a standard RFC 1035 BIND zonefile from your current DNS provider, preview the parsed records first (`"mode": "preview"`), and then apply them (`"mode": "apply"`):

```bash
# 1. Preview parsed records without modifying the zone
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/import/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d "{
    \"zonefile\": $(jq -Rs . < ./example.com.zone),
    \"mode\": \"preview\",
    \"replace\": false
  }"

# 2. Apply the import once the preview matches your live zone
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/import/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d "{
    \"zonefile\": $(jq -Rs . < ./example.com.zone),
    \"mode\": \"apply\",
    \"replace\": false
  }"
```

</TabItem>
<TabItem value="provider" label="1-Click Cloudflare / Route 53 Import">

Pull your exact zone inventory directly from the Cloudflare or Amazon Route 53 API. Provider credentials are used strictly in memory for that single import call, scrubbed from error logs and telemetry, and **never stored** by Hippius.

- **Cloudflare:** create a short-lived read-only Cloudflare API token with `Zone:DNS:Read` permission on the domain (pass `credentials.api_token`, plus optional top-level `provider_zone_id`).
- **Amazon Route 53:** use a read-only IAM credential with `route53:ListHostedZonesByName` and `route53:ListResourceRecordSets` (pass `credentials.access_key_id` and `credentials.secret_access_key`, optional `credentials.session_token`, and optional top-level `provider_zone_id`).

```bash
# Preview records directly from Cloudflare before applying
curl -sS -X POST "https://api.hippius.com/api/dns/zones/$ZONE_ID/import-provider/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-dns-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "provider": "cloudflare",
    "credentials": {
      "api_token": "cf_readonly_dns_token"
    },
    "mode": "preview"
  }'
```

Swap `"mode": "preview"` to `"mode": "apply"` to commit the imported records, then revoke the temporary read-only Cloudflare or AWS token.

</TabItem>
</Tabs>

---

## Step 2: Check Existing DNSSEC (`DS`) Before Switching Nameservers

When you add or verify a zone, Hippius inspects the parent TLD registry for existing DNSSEC Delegation Signer (`DS`) records and reports the result in `delegation.parent_has_ds` and `delegation.parent_ds_warning`.

:::warning Remove Old Registrar `DS` Records First
If `delegation.parent_has_ds` is `true` (your domain currently has DNSSEC enabled at your previous DNS host):

1. **Delete the old `DS` record at your domain registrar** before changing nameservers.
2. **Wait for the parent TLD `DS` TTL to expire** (typically `1` to `24` hours depending on the TLD, such as `.com` or `.io`; verify with `dig +short DS example.com @1.1.1.1` until it returns empty).

Switching nameservers while the parent TLD still publishes your previous provider's `DS` key tag causes DNSSEC-validating resolvers (`1.1.1.1`, `8.8.8.8`, `9.9.9.9`) to return `SERVFAIL` until the stale `DS` expires.
:::

---

## Step 3: Update the 2 Assigned Nameservers at Your Registrar

Open your domain registrar's **Nameservers** settings (not `NS` records inside your old DNS zonefile, but the registrar's authoritative delegation setting) and replace all existing nameservers with **only** the two `*.ns.hippiusdns.com` hosts assigned to your zone:

```text
aria.ns.hippiusdns.com
theo.ns.hippiusdns.com
```

:::note Use your zone's exact assigned pair
Because Hippius assigns each zone claim a unique pair out of 64 `(Pool A, Pool B)` combinations (`*.ns.hippiusdns.com`), always copy the exact two hostnames shown on your zone card or returned in `nameservers` by `GET /api/dns/zones/<zone_id>/`. Do not leave old provider nameservers mixed in alongside `*.ns.hippiusdns.com`.
:::

---

## Step 4: Verify Delegation & Enable 1-Click DNSSEC

1. **Trigger live delegation verification:** click **Verify delegation** in the console (or run `hippius dns zones verify <zone_id>` / `POST /api/dns/zones/<zone_id>/verify/`). Once the live parent delegation matches your assigned `{ns_a, ns_b}` pair, your zone transitions from `pending_ns` to `active` and begins answering globally from all Hippius DNS POPs within seconds.

2. **Test live authoritative resolution:**

   ```bash
   dig +short example.com @aria.ns.hippiusdns.com
   dig +short NS example.com @1.1.1.1
   ```

3. **Enable 1-click offline-signed DNSSEC:** toggle **DNSSEC** on in the zone's **DNSSEC & Settings** tab (or call `POST /api/dns/zones/<zone_id>/dnssec/` with `{"enabled": true}`). Hippius generates an offline `ECDSAP256SHA256` (Algorithm `13`) zone key, pre-signs every RRset in the control plane, and displays your registrar `DS` parameters:
   - **Key Tag:** integer returned in `dnssec.key_tag`
   - **Algorithm:** `13` (`ECDSAP256SHA256`)
   - **Digest Type:** `2` (`SHA-256`)
   - **Digest:** 64-character hex SHA-256 digest returned in `dnssec.digest` (full BIND line in `dnssec.ds_record`)

4. **Publish the new `DS` record at your registrar:** paste the Key Tag, Algorithm `13`, Digest Type `2`, and SHA-256 Digest into your registrar's DNSSEC form. Confirm end-to-end validation with `dig +dnssec example.com @1.1.1.1` (look for the `ad` Authenticated Data flag).

---

## Next Steps

- Turn on the 1-click **Edge Proxied (`CDN + WAF`)** toggle or bind subdomains directly to S3 buckets, Compute VMs, and hardware-attested App Engine CVMs in [Edge Proxy & Hippius Native Targets](/use/dns/proxy-and-targets).
- Mint a least-privilege `dns`-scoped Personal Access Token for Certbot / ACME `DNS-01` or Terraform/CI pipelines in [CLI & REST API Reference](/use/dns/cli-and-api).
