---
id: cdn
title: Hippius CDN
sidebar_label: CDN
slug: /use/cdn
description: Put the Hippius CDN in front of an S3 bucket. Create a zone, serve it on its default hostname or your own domain, host a static site or single-page app, set cache rules, purge, read traffic stats, and understand CDN prices, billing regions and the monthly spend cap.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The Hippius CDN serves the objects of one of your S3 buckets from cache nodes close to your visitors. You can drive every step — creating zones, attaching custom domains, automating DNS records, setting cache rules, and purging — from the terminal with `hippius cdn` (`pip install --upgrade hippius`), via the `/api/cdn/` REST API, through the [Hippius MCP Server (`hippius mcp`)](/cli/mcp), or in the console under **CDN** in the sidebar.

## How it works

A **zone** is a CDN in front of one bucket, or one folder (prefix) of it. As soon as you create it, the zone is served over HTTPS on its default hostname, `ZONE_ID.c.hipcdn.net`. You can add your own domains to it.

<Unordered>
  <li><strong>Origins.</strong> Hippius Object Storage buckets, public or private. Other web servers (HTTP(S) origins) aren't supported yet.</li>
  <li><strong>Regions.</strong> Cache nodes serve from France (FR) and Australia (AU). Visitors in Oceania are sent to AU (or to FR if AU has no node up), everyone else to FR. The <strong>shield region</strong> of a zone is the cache the other regions fill from: pick the one nearest the bucket. FR is the default.</li>
  <li><strong>Limits.</strong> 10 zones per account and 20 custom domains per zone. Each cache node serves a zone up to 20,000 requests per second and 2,000 Mbit/s: above that, new requests get <code>503</code> with <code>Retry-After</code>, and aren't billed.</li>
</Unordered>

## Create a zone

<Tabs groupId="cdn-surface">
<TabItem value="cli" label="CLI (hippius)" default>

```bash
# Create a CDN zone fronting an S3 bucket (--public acknowledges that objects under the bucket/prefix
# become publicly readable over the CDN hostname, even if the bucket itself is private on S3)
hippius cdn zones create --name results-cdn --bucket my-results --public --yes

# Optional: serve only a prefix, set static-site / SPA options, or customize the monthly spend cap
hippius cdn zones create \
  --name docs-site \
  --bucket my-results \
  --prefix public/ \
  --shield-region FR \
  --index-document index.html \
  --spa-fallback true \
  --monthly-cap 20 \
  --public \
  --yes

# List zones or inspect one zone (default hostname <zone_id>.c.hipcdn.net, custom hostnames, cap)
hippius cdn zones list
hippius cdn zones get zab12cd34ef56
```

</TabItem>
<TabItem value="api" label="REST API">

```bash
curl -sS -X POST "https://api.hippius.com/api/cdn/zones/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-cdn-setup/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "results-cdn",
    "origin": {
      "kind": "s3",
      "bucket": "my-results"
    },
    "shield_region": "FR",
    "monthly_cap": "20"
  }'
```

To serve only a folder or host a single-page application, include `"prefix": "public/"` inside `"origin"` and top-level `"index_document": "index.html"` / `"spa_fallback": true`.

</TabItem>
<TabItem value="console" label="Console">

<Ordered>
  <li>Open <strong>CDN &amp; WAF</strong> in the sidebar and click <BgStyledText>New zone</BgStyledText>.</li>
  <li>Pick the <strong>Bucket</strong>. Optionally enter a <strong>prefix</strong>, a folder such as <code>public/</code>, to serve only the objects under it.</li>
  <li>Give the zone a name, choose the shield region and the <strong>monthly spend cap</strong> ($20 by default, from $1 to $100,000).</li>
  <li>Create it. The default hostname serves within a few seconds.</li>
</Ordered>

</TabItem>
</Tabs>

A zone in front of a private bucket creates a read-only key on that bucket for the cache nodes, so creating one needs admin access to Object Storage as well as to CDN on a [shared account](/use/console/team).

:::warning A zone makes a private bucket public
With a private bucket, every object under `<bucket>/<prefix>` becomes publicly readable through the zone. Use a prefix that holds only what you want to publish.
:::

## What visitors receive

<Unordered>
  <li><strong>HTTPS.</strong> Plain HTTP requests are redirected to HTTPS (301), unless you turn that off in the zone's settings.</li>
  <li><strong>GET and HEAD only.</strong> Other methods get 405, and so does <code>OPTIONS</code> unless the zone has a CORS policy. Range requests work.</li>
  <li><strong>Content type.</strong> Each object is served with the <code>Content-Type</code> stored in Object Storage. Only when it has none, or a generic one (<code>application/octet-stream</code>), is it guessed from the extension, and only for images, audio, video, fonts, CSS, JavaScript, JSON, WebAssembly and plain text. HTML, SVG and XML are never guessed: upload them with an explicit `Content-Type`. <code>X-Content-Type-Options: nosniff</code> is always sent.</li>
  <li><strong>HTML on the default hostname is sandboxed.</strong> On <code>ZONE_ID.c.hipcdn.net</code>, HTML, SVG and other XML get <code>Content-Security-Policy: sandbox allow-scripts</code>. On your own domains they don't, so serve a website from a custom domain.</li>
  <li><strong>CORS only when you turn it on.</strong> By default the CDN adds no <code>Access-Control-*</code> headers, so a page served from another origin can't read the zone's files with <code>fetch</code> or XHR, or load web fonts from it. To allow it, set a CORS policy on the zone (see <a href="#allow-cross-origin-requests-cors">Allow cross-origin requests (CORS)</a>). On the default hostname, HTML is sandboxed, so even same-host requests count as cross-origin.</li>
  <li><strong>Headers passed through</strong> from the object: <code>Content-Type</code>, <code>Content-Length</code>, <code>Content-Range</code>, <code>Content-Encoding</code>, <code>Content-Language</code>, <code>Content-Disposition</code>, <code>ETag</code>, <code>Last-Modified</code> and <code>Accept-Ranges</code>.</li>
</Unordered>

:::note Uploading from the console
Objects uploaded from the console keep the file's type, so they are served with it, HTML included. See [Uploading objects](/use/console/s3#uploading-objects).
:::

## Host a static site or single-page app

A zone can serve a website built to static files (plain HTML, or a React, Vue or Svelte app) straight from its bucket. Set it up in the **Static website** section of the zone's **Settings** tab:

<Unordered>
  <li><strong>Index document</strong> (<code>index.html</code> by default): <code>/</code> and every path ending in <code>/</code> serve that file from the same folder, so <code>/docs/</code> serves <code>docs/index.html</code>. It is one file name, without <code>/</code>.</li>
  <li><strong>Single-page app: serve the index for unknown paths.</strong> A path with no object behind it answers <code>200</code> with the index document instead of a 404, so your app's router handles <code>/profile/42</code>. Server errors (5xx) are never replaced, and the bucket is never listed.</li>
  <li><strong>Excluded prefixes</strong> (<code>/assets/</code> by default, up to 16): a missing file under them keeps its 404, so a broken script or image link never gets the HTML page back. Add your build's asset folders, such as <code>/static/</code>.</li>
</Unordered>

To publish a site:

<Ordered>
  <li>Upload the build output to a bucket (or a folder of it), keeping each file's <code>Content-Type</code>: HTML is never guessed from the extension (see <a href="#what-visitors-receive">What visitors receive</a>). A public bucket is fine as the origin of a static site.</li>
  <li>Create a zone on it, with the folder as its prefix, such as <code>build/</code>.</li>
  <li>Turn on the index document and, for a single-page app, the fallback.</li>
  <li>Add your own domain: HTML on the default hostname is sandboxed, so serve the site from a custom domain.</li>
  <li>After each deploy, purge what changed, or everything, in the <strong>Purge</strong> section of the <strong>Caching</strong> tab.</li>
</Ordered>

To publish a new version, purge `/index.html` (or a prefix that contains it, such as `/`), not the path `/` alone. The index document is cached under its object path, so a path purge of `/` leaves the old `/index.html` in the cache. The same goes for folders: purge the path `/docs/index.html`, or the prefix `/docs/`.

Cache rules on a static-site zone match the object path that is served: the home page matches `/index.html`, not `/`.

The zone's **Origin** section on the same tab changes its bucket or prefix, for example to switch to a new build folder. The whole zone is purged at once, so nothing from the previous origin is served again. Moving to a private bucket needs admin access to Object Storage, as at creation.

## Allow cross-origin requests (CORS)


Turn CORS on in the **CORS** section of the zone's **Settings** tab when a page on another origin loads the zone's files with `fetch` or XHR, or loads web fonts from it:

<Unordered>
  <li><strong>Allowed origins</strong>: up to 32, one per line, each a scheme, a host and an optional port with no path, such as <code>https://app.example.com</code> or <code>http://localhost:3000</code>. Leave out the default port (<code>:443</code> for https, <code>:80</code> for http). <code>{"https://*.example.com"}</code> allows exactly one level of subdomain (the <code>*</code> stands for one label, same scheme): it matches <code>a.example.com</code>, but not <code>example.com</code> or <code>a.b.example.com</code>. Or choose <strong>Any origin ({"*"})</strong> for public files.</li>
  <li><strong>Methods</strong>: GET, HEAD or both. The preflight (<code>OPTIONS</code>) is always answered.</li>
  <li><strong>Allowed request headers</strong>: headers a page may send beyond the simple ones, such as <code>range</code>. <strong>Exposed response headers</strong>: headers a page's script may read, such as <code>etag</code> or <code>content-length</code>. Up to 32 each, or <code>{"*"}</code> for any.</li>
  <li><strong>Preflight cache</strong>: how long a browser reuses a preflight answer, from 0 to 86400 seconds (600 by default).</li>
  <li><strong>Allow credentials</strong>: for requests sent with cookies or <code>credentials: "include"</code>. It can't be combined with <strong>Any origin</strong>, or with <code>{"*"}</code> as the headers.</li>
</Unordered>

With **Any origin**, every response carries `Access-Control-Allow-Origin: *`. With listed origins, a request from one of them gets its own origin back, a request from any other origin gets no CORS header, and every response carries `Vary: Origin`. CORS headers are sent on error responses too. The cache nodes answer preflight requests themselves with 204: each one counts as one request, with no bytes, and counts toward the zone's request limit.

Through the API, send `PATCH /api/cdn/zones/ZONE_ID/` with `{"cors": {...}}` to set a policy, or `{"cors": null}` to turn CORS off. Each write replaces the whole policy, and keys you leave out take their defaults:

```json
{
  "cors": {
    "allow_origins": ["https://app.example.com", "https://*.example.org"],
    "allow_methods": ["GET", "HEAD"],
    "allow_headers": ["range"],
    "expose_headers": ["etag"],
    "max_age": 600,
    "allow_credentials": false
  }
}
```

An invalid policy is refused with `400` and the code `invalid_cors`, and the response says why.

## Use your own domain

:::info Public exposure gate (`public_exposure_locked`) & free first custom domain
- **Eligibility:** attaching a custom domain to a CDN zone requires **`$5` in total real payments**, OR **`$1` in real payments plus at least `7 days` of account age** (the same platform gate that unlocks public S3 buckets and public Hub repositories). Before then, adding a custom hostname returns `403 public_exposure_locked` with `how_to_activate`. The default `<zone_id>.c.hipcdn.net` hostname works immediately after your first `$1`.
- **1st custom domain free (`$0 / month`):** your first active custom domain is **waived (`$0/mo`)** under the monthly Free Starter Allowance (`>= $1` paid in the last 365 days or real balance `>= $1`), on **Hippius Pro (`$10/mo`)**, and for any domain authoritative on [Hippius DNS (`hippiusdns.com`)](/use/dns). Additional custom domains cost `$1 / month`.
:::

You can attach and verify a custom domain headlessly from the CLI, via REST, in one step through Hippius Authoritative DNS, or in the Console. The examples below use `social.example.com` on a zone whose default hostname is `ZONE_ID.c.hipcdn.net`.

<Tabs groupId="cdn-surface">
<TabItem value="cli" label="CLI (hippius)" default>

```bash
# 1. Register the custom hostname on your CDN zone (prints the 3 DNS records to publish)
hippius cdn hostnames create zab12cd34ef56 social.example.com --yes

# 2a. Optional 1-command DNS setup at Cloudflare or Route 53 (mode-0600 JSON file; credential is never stored)
#     Cloudflare JSON: {"api_token": "...", "zone_id": "..."}
#     Route 53 JSON:   {"access_key_id": "...", "secret_access_key": "...", "session_token": "...", "hosted_zone_id": "..."}
hippius cdn hostnames dns-setup zab12cd34ef56 social.example.com \
  --provider cloudflare \
  --credentials-file ~/.config/hippius/cloudflare.json \
  --yes

# 2b. Or trigger an immediate DNS verification check after publishing the records yourself
hippius cdn hostnames verify zab12cd34ef56 social.example.com
hippius cdn hostnames list zab12cd34ef56
```

</TabItem>
<TabItem value="hippius-dns" label="Hippius DNS (Zero Manual Records)">

If your domain is delegated to [Hippius Authoritative DNS (`hippiusdns.com`)](/use/dns) (`3` free zones included), link an apex (`@`) or subdomain record directly to your S3 bucket with `--proxied` — Hippius handles `ALIAS` flattening, GeoDNS, and automatic zero-click ACME `DNS-01` TLS certificates with no manual `_acme-challenge` or `_hippius-cdn` records:

```bash
# Claim the DNS zone (if not already hosted on hippiusdns.com)
hippius dns zones create example.com --yes

# Bind @ apex (or --name social) directly to your S3 bucket behind Hippius Edge CDN
hippius dns records create dz_a1b2c3d4e5f6a7b8 \
  --record-type ALIAS \
  --name @ \
  --target-s3-bucket my-results \
  --ttl 60 \
  --proxied
```

</TabItem>
<TabItem value="api" label="REST API">

```bash
# 1. Add a custom hostname (returns the CNAME, _hippius-cdn TXT, and _acme-challenge CNAME records)
curl -sS -X POST "https://api.hippius.com/api/cdn/zones/$ZONE_ID/hostnames/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-cdn-setup/1.0" \
  -H "Content-Type: application/json" \
  -d '{"hostname": "social.example.com"}'

# 2. Trigger an immediate verification check once DNS records are published
curl -sS -X POST "https://api.hippius.com/api/cdn/zones/$ZONE_ID/hostnames/social.example.com/verify/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-cdn-setup/1.0"

# Optional: write the 3 records automatically at Cloudflare or Route 53 (credential used once in RAM, never stored)
curl -sS -X POST "https://api.hippius.com/api/cdn/zones/$ZONE_ID/hostnames/social.example.com/dns-setup/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-cdn-setup/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "provider": "cloudflare",
    "credentials": {"api_token": "cf_dns_edit_token"}
  }'
```

</TabItem>
<TabItem value="console" label="Console">

On the zone's **Domains** tab, click <BgStyledText>Add domain</BgStyledText> and enter `social.example.com`. The console shows the exact DNS values for your domain, ready to copy (or offers **Set up automatically** for Cloudflare and Route 53).

</TabItem>
</Tabs>

### The three records

| Record | Value | What it does |
|---|---|---|
| `CNAME social.example.com` | `ZONE_ID.c.hipcdn.net` | Sends visitors to the CDN, and proves you own the name. Creating it switches live traffic to Hippius. |
| `TXT _hippius-cdn.social.example.com` | `hippius-cdn-…` (your token) | Proves you own the name. Optional for a subdomain (the CNAME proves it too), but it lets you prove ownership, and get the certificate, before you move the CNAME. Required for a bare domain. |
| `CNAME _acme-challenge.social.example.com` | `….dcv.c.hipcdn.net` | **Required** for the HTTPS certificate: it lets Hippius complete the certificate authority's DNS check for your name. |

Either the hostname CNAME or the TXT is enough to prove ownership. Once it is proven and the certificate is issued, the domain is **Active** and served. It is billed only once its traffic points to the CDN: from the first check that sees the hostname CNAME (for a bare domain, its ALIAS flattened into Hippius CDN addresses) in place. With the TXT alone, the console shows it as verified, with billing starting when traffic points to the CDN. Such a domain is checked again every 10 minutes, so billing starts shortly after you switch the CNAME.

A name can hold a CNAME and nothing else. If `social.example.com` already has an A, AAAA or CNAME record (for example a CNAME to CloudFront), edit or delete it rather than adding a second one. The same goes for an old `_acme-challenge` TXT record left by another certificate tool.

<Unordered>
  <li><strong>A bare domain</strong> (<code>example.com</code>) needs an ALIAS, ANAME or flattened CNAME record at your DNS provider, and the TXT record. Route 53 can't alias to another provider's name: serve the CDN on <code>www</code> and redirect the bare domain to it.</li>
  <li><strong>CAA records.</strong> Certificates come from Let's Encrypt or Google Trust Services. If your domain or a parent domain has CAA records, they must allow both <code>letsencrypt.org</code> and <code>pki.goog</code>, or no certificate can be issued. Without CAA records, there is nothing to do.</li>
  <li><strong>Wildcard domains</strong> (<code>*.example.com</code>) aren't supported.</li>
</Unordered>

### Name fields: the part before your domain

Most DNS editors add your domain to whatever you type in the name field. For `social.example.com`, type only the part before `example.com`:

| Record | Type in the name field |
|---|---|
| Hostname CNAME | `social` |
| TXT | `_hippius-cdn.social` |
| Certificate CNAME | `_acme-challenge.social` |

Typing the full name in such an editor creates `social.example.com.example.com`, which never works. The console reads your domain's nameservers to find the zone your provider hosts, and shows the exact name to type next to each record.

### Instructions by DNS provider

The console detects your DNS provider from your domain's nameservers and shows its tips. In short:

| Provider | Name field | Notes |
|---|---|---|
| **Cloudflare** | Relative (`_acme-challenge.social`) or the full name: both work | Set the proxy status of **both CNAME records to DNS only (grey cloud)**. A proxied (orange cloud) CNAME hides the CDN behind Cloudflare's addresses: the CNAME can't be checked, and visitors reach Cloudflare instead of Hippius. One-click setup is available (see below). |
| **Amazon Route 53** | Relative: in **Create record**, type the part before your domain in **Record name** (Route 53 shows the domain after it) | A bare domain can't alias to another provider's name: use a `www` hostname and redirect the bare domain. If the name has an alias record (for example an A alias to CloudFront), delete it, or let one-click setup replace it. One-click setup is available. |
| **SiteGround** | Relative: in **Site Tools > Domain > DNS Zone Editor**, pick the record type and type the part before your domain in **Name** (SiteGround shows the domain after it) | If the hostname already has an A or CNAME record (for example to CloudFront, or to the site itself), delete or edit it first. |
| **GoDaddy** | Relative: **DNS Management > Add New Record**, **Name** is the part before your domain | If a record already exists for the name, edit it instead of adding a second one. |
| **OVHcloud** | Relative: **DNS zone > Add an entry**, **Sub-domain** is the part before your domain | End the CNAME targets with a dot (`ZONE_ID.c.hipcdn.net.`): without it, OVHcloud appends your domain to the target. |
| **Gandi** | Relative: **DNS records > Add record**, **Name** is the part before your domain | In text (zone file) mode, end the CNAME targets with a dot. |
| **Namecheap** | Relative: **Advanced DNS > Add new record**, **Host** is the part before your domain | |
| **IONOS** | Relative: **Domains & SSL > DNS > Add record**, **Host name** is the part before your domain | |
| **Google Cloud DNS** | Relative in the console (**Add standard**: the domain is shown after **DNS name**) | With `gcloud`, use the full name with a final dot: `_acme-challenge.social.example.com.` |
| **DigitalOcean** | Relative: **Networking > Domains**, **Hostname** is the part before your domain | |
| **Vercel** | Relative: the domain's **DNS Records**, **Name** is the part before your domain | |
| **Hostinger** | Relative: **DNS / Nameservers > Manage DNS records**, **Name** is the part before your domain | |
| **Porkbun** | Relative: **DNS Records**, **Host** is the part before your domain (empty for the domain itself) | |
| **Other providers** | Usually relative | If your editor shows the full name in the field, type the full name instead. |

### Checking the records

The domain is checked every minute for the first hour, every 10 minutes for a day, then hourly until 7 days after the first check. On the **Domains** tab, each of the three records has its own line:

<Unordered>
  <li>✓: the record is in place.</li>
  <li>✗ <strong>missing</strong>: nothing is published at that name yet.</li>
  <li>✗ <strong>wrong</strong>: something else is published there, and the console shows what it found instead, for example a CNAME pointing to <code>d4x3….cloudfront.net</code>, or address (A) records where a CNAME is expected.</li>
  <li>For a bare domain, the ALIAS can't be checked by name (it is flattened into addresses): the TXT record proves it. Once those addresses are all Hippius CDN addresses, the ALIAS shows as in place and billing starts.</li>
</Unordered>

**Check now** checks the domain at once: at most once every 10 seconds per domain, and 30 times a minute per user (it needs CDN operator access on a shared account). Once the DNS is proven, the certificate is issued, provided the `_acme-challenge` CNAME is in place, and the domain turns **Active**.

If a domain stops proving ownership (neither the CNAME nor the TXT points at the zone any more), it stops being served and billed. Fixing the DNS within 7 days restores it; billing starts again once its CNAME points to the CDN again. While the TXT stays in place, moving the CNAME elsewhere is not detected and the domain stays billed: remove the domain from the zone when you stop using it.

### One-click setup (Cloudflare and Route 53)

If your DNS is at Cloudflare or Route 53, <BgStyledText>Set up automatically</BgStyledText> on the **Domains** tab writes the records for you with a credential you paste:

<Unordered>
  <li>The credential is used <strong>once</strong>, during that request, to write the records, then dropped. Hippius never stores it, logs it or shows it back.</li>
  <li>Before writing anything, the existing records at those names are read. If one would be replaced, for example the hostname's CNAME still pointing at CloudFront, the console shows what is there and asks you to confirm <strong>Replace</strong>. Replacing the hostname's own record switches its live traffic to Hippius. Nothing is written until you confirm.</li>
  <li><strong>Only the verification records</strong> writes just the TXT and <code>_acme-challenge</code> records and leaves the hostname's record alone, so the certificate is issued while traffic still goes to your current host. The TXT proves ownership, so the domain turns <strong>Active</strong>, but it isn't billed until you switch the CNAME and its traffic points to the CDN. No reminder tells you to switch it: do it when you are ready.</li>
  <li>Other TXT records on <code>_hippius-cdn.social.example.com</code> are kept. Old Hippius tokens there (<code>hippius-cdn-…</code>) are replaced without asking. Records that are already right are left as they are.</li>
  <li>It needs the same access as editing the zone (CDN admin on a <a href="/use/console/team">shared account</a>), and is limited to 10 times per hour per user.</li>
</Unordered>

**Cloudflare.** Create an API token (**My Profile > API Tokens > Create Token**) with the permission **Zone > DNS > Edit**, limited to your domain's zone. Either add **Zone > Zone > Read** so Hippius can find the zone, or paste the zone's **Zone ID** (shown on its overview page). The CNAME records are written DNS only. Delete the token once the domain is set up.

**Route 53.** Prefer a short-lived credential: create a role with the policy below, run `aws sts assume-role --role-arn ROLE_ARN --role-session-name hippius-cdn --duration-seconds 900`, and paste the access key ID, secret access key and session token it returns. Optionally paste the hosted zone ID. The minimal policy, for `social.example.com` in hosted zone `HOSTED_ZONE_ID`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {"Effect": "Allow", "Action": "route53:ListHostedZones", "Resource": "*"},
    {"Effect": "Allow", "Action": "route53:ListResourceRecordSets",
     "Resource": "arn:aws:route53:::hostedzone/HOSTED_ZONE_ID"},
    {"Effect": "Allow", "Action": "route53:ChangeResourceRecordSets",
     "Resource": "arn:aws:route53:::hostedzone/HOSTED_ZONE_ID",
     "Condition": {"ForAllValues:StringEquals": {
       "route53:ChangeResourceRecordSetsNormalizedRecordNames": [
         "social.example.com", "_hippius-cdn.social.example.com", "_acme-challenge.social.example.com"],
       "route53:ChangeResourceRecordSetsRecordTypes": ["CNAME", "TXT", "A", "AAAA"]}}}
  ]
}
```

`route53:ListHostedZones` can be dropped if you paste the hosted zone ID. `A` and `AAAA` are only needed to replace an existing alias or address record at the hostname. All the changes are applied as one batch. On Route 53, a bare domain can only get the verification records.

### Reminder emails

While a domain's DNS isn't proven, the account owner gets:

| When | Email |
|---|---|
| 1 day after the first check | **Action needed**: the records, and what the last check found for each one. |
| 3 days after | **Reminder**: the same, as last checked. |
| 6 days after | **Last reminder**: "we stop checking on DATE", 7 days after the first check. |

Each email lists the records not confirmed correct (missing, wrong, or a failed lookup), with what was found instead, and your DNS provider's tips when it was detected. The emails stop as soon as the DNS is proven.

At 7 days the domain turns **Failed**: it isn't checked automatically any more, isn't served and isn't billed. No email is sent after 8 days. Fix the records and press **Check now**: it checks at once, and if the DNS still doesn't prove the domain, starts a new week of checks and reminders. Or remove the domain from the zone.

The two reminders respect the email notifications switch in your account settings; the first email is always sent.

## Cache rules and purging

**By default**, a zone caches successful responses (200 and 206) for 1 hour and 404s for 1 minute. Redirects (3xx) and server errors (5xx) aren't cached. Visitors get `Cache-Control: public, max-age=3600`. The origin's own `Cache-Control` and `Expires` are ignored. The query string isn't part of the cache key, and isn't sent to the bucket: a file is cached once per path.

The **Cache rules** section of the zone's **Caching** tab holds an ordered list of up to 50 rules. Each rule matches a path prefix, a glob or a list of file extensions, and sets one or more actions: how long the cache keeps a file (`edge_ttl`, in seconds, or `"origin"` to follow the object's own `Cache-Control` or `Expires`), how long browsers keep it (`browser_ttl`), which query parameters are part of the cache key, whether to bypass the cache, and whether to ignore `Set-Cookie`. Rules are evaluated top to bottom and the first match wins, whole: put specific rules first. Click <BgStyledText>Save rules</BgStyledText> to save the list.

The **Purge** section of the same tab invalidates what you name on every cache node: paths, folders (prefixes ending in `/`), or everything. The next request for it is fetched from the origin. A purge usually reaches every node in under a minute. A request names up to 1,000 paths or prefixes. You can purge up to 100 times a minute per zone, and everything once a minute.

Through the CLI or REST API:

```bash
# CLI: purge everything, specific paths, or folder prefixes, and update cache rules
hippius cdn purges create zab12cd34ef56 --everything
hippius cdn purges create zab12cd34ef56 --path /index.html --prefix /docs/
hippius cdn rules update zab12cd34ef56 --rules-file ./cdn-rules.json --yes

# REST API: send POST /api/cdn/zones/ZONE_ID/purge/ with one of {"paths": [...]}, {"prefixes": [...]} or {"all": true}
curl -sS -X POST "https://api.hippius.com/api/cdn/zones/$ZONE_ID/purge/" \
  -H "Authorization: Token $HIPPIUS_TOKEN" \
  -H "User-Agent: hippius-cdn-purge/1.0" \
  -H "Content-Type: application/json" \
  -d '{"all": true}'
```

## Traffic stats

The zone's **Traffic** tab (**Traffic & Logs** when the zone has the WAF) shows what it served over the last 24 hours, 7 days or 30 days: bytes, requests and cache hit ratio, a chart over time, a breakdown by the region of the cache node that answered, responses by status class, the bytes fetched from the bucket, and the requests refused and not billed (such as those of a paused zone). Traffic shows there within a few minutes.

## Prices

Accounts with **`>= $1` paid in the last 365 days** (or a real balance `>= $1`, 1 allowance per payer) — as well as subscribers to **Hippius Pro (`$10 / month` all-inclusive)** — receive a monthly **Free Starter Allowance** on CDN:

<Unordered>
  <li><strong>50 GB / month of Europe (FR) egress</strong> included at <code>$0</code> every calendar month (UTC).</li>
  <li><strong>1st custom domain free (<code>$0 / month</code>)</strong> once your account passes the <a href="#use-your-own-domain">public exposure gate</a> (<code>$5</code> total real payments, or <code>$1</code> payment + 7 days account age; domains authoritative on <a href="/use/dns">Hippius DNS</a> also get their first custom domain waived).</li>
</Unordered>

Usage above your monthly free allowance is billed by the hour from your balance, like [Compute](/use/compute/billing):

| What | Included monthly (after `$1` or on Hippius Pro) | Then |
|---|---|---|
| Data billed in FR (Europe & global default) | **50 GB / month** | $0.010 per GB |
| Data billed in AU (Oceania) | — | $0.060 per GB |
| Requests | Included within fair use | $0.002 per 10,000 |
| Custom domain | **1st active custom domain `$0 / month`** *(requires public exposure gate)* | $1 per additional domain per month, billed by the hour while the domain and its zone are active and its CNAME (or ALIAS) points to the CDN |

The default hostname (`ZONE_ID.c.hipcdn.net`) is always free. Data is counted in GB of 10<sup>9</sup> bytes, headers included. Requests the CDN refuses itself, such as those of a paused zone, aren't billed. Inspect live machine-readable rates anytime without a token via `hippius cdn prices` or `GET https://api.hippius.com/api/cdn/prices/`.

**Billing region.** Each byte is billed at the cheaper of two regions: the one that served it, and your visitor's. A visitor in Oceania counts as AU, and a visitor anywhere else, or whose country is unknown, is billed at the cheapest region. So a byte served from Australia to a visitor in Europe costs the FR price, and a failover never raises your bill.

Prices can change. The console's CDN pages show the current ones, and the create form has a cost estimate. CDN lines appear in **Compute Usage** with the rest of your hourly usage.

## Monthly spend cap

Each zone has a monthly spend cap: $20 by default, from $1 to $100,000 (1 credit = $1). It is a hard stop, not a warning. The cap is per zone; there is no account-wide CDN cap. The month runs in UTC. Its spend (traffic, requests, custom domains and the [WAF add-on](/use/cdn/firewall#tiers-and-prices)) is checked every minute, and shown in the zone list and on the zone's **Settings** tab.

<Unordered>
  <li><strong>At 80% of the cap</strong>, you get an email.</li>
  <li><strong>At the cap</strong>, the zone is <strong>paused</strong>, and you get an email. Every request, on the default hostname and on your custom domains, is answered <code>503</code>, and nothing is billed: not the requests, not the custom domains.</li>
  <li><strong>No fallback.</strong> A paused zone doesn't send visitors to the bucket or redirect them anywhere: requests stop at the cache node. Your bucket and its files aren't touched.</li>
  <li><strong>Resuming.</strong> Raise the cap on the zone's <strong>Settings</strong> tab: the zone serves again within a minute of the cap going above the month's spend. Otherwise it resumes by itself on the 1st of the next month. Either way, you get an email when it serves again.</li>
</Unordered>

Because the spend is checked every minute, a zone can end slightly above its cap.

If your account's unpaid usage gets its virtual machines stopped, its zones are **suspended** too: they answer `403` until the balance is settled, then serve again.

## From the command line

Every step on this page is also in [`hippius`](/cli), the Hippius command line. Run each write with `--dry-run` in place of `--yes` first: it prints the request and sends nothing. From a bucket to a zone on your own domain, with a WAF and a cap:

```bash
hippius cdn prices                                              # needs no token
hippius cdn estimate --traffic FR=500 --requests 2000000 --custom-hostnames 1 --waf standard=1

# 1. The zone, with its cap in credits (1 credit = $1)
hippius cdn zones create --name site --bucket my-site --prefix public/ --monthly-cap 50 --public --yes

# 2. Your domain: the answer lists the three DNS records
hippius cdn hostnames create ZONE_ID cdn.example.com --yes

# 3. Publish the records yourself, or let hippius write them at Cloudflare or Route 53
hippius cdn hostnames dns-setup ZONE_ID cdn.example.com --provider cloudflare --credentials-file ~/cloudflare.json --yes
hippius cdn hostnames verify ZONE_ID cdn.example.com
hippius cdn hostnames list ZONE_ID

# 4. The WAF, in log mode first, then rate limits from a file
hippius cdn waf update ZONE_ID --tier standard --mode log --yes
hippius cdn waf rate-limits update ZONE_ID --rules-file rate-limits.json --yes
hippius cdn waf update ZONE_ID --mode on --yes

# 5. Raise or lower the cap later
hippius cdn cap update ZONE_ID --monthly-cap 100 --yes
```

`ZONE_ID` comes from the create answer, or `hippius cdn zones list`. `--public` acknowledges that the zone publishes everything under the bucket and prefix (see the warning in [Create a zone](#create-a-zone)); it is checked by `hippius` and not sent. The Cloudflare credentials file is a mode-0600 JSON file such as `{"api_token": "...", "zone_id": "..."}`; `hippius cdn hostnames dns-setup --help` gives the Route 53 form. The rate-limit file is described on [WAF](/use/cdn/firewall#rate-limits-from-the-command-line).

## Emails

The account owner is emailed when a zone reaches 80% of its cap, is paused by its cap or serves again, is suspended for unpaid usage or blocked, when a custom domain turns active or needs action (DNS not proven after 1, 3 and 6 days: see [Reminder emails](#reminder-emails); certificate not issued; DNS moved), when a certificate is about to expire or has expired, and on the 1st of each month with a summary of last month's CDN usage, if there was any. The monthly summary and the two DNS reminders respect the email notifications switch in your account settings; the others are always sent.

## Where to next

<Unordered>
  <li><a href="/use/cdn/firewall">WAF</a>: block, allow or rate-limit requests to a zone with firewall rules.</li>
  <li><a href="/use/console/s3">Object Storage</a>: create the bucket that serves as your origin.</li>
  <li><a href="/use/compute/billing">Billing and quotas</a>: how hourly usage is charged.</li>
  <li><a href="/use/console/team">Shared accounts</a>: give team members access to your CDN.</li>
</Unordered>
