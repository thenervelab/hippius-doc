---
id: status
title: Status Page
sidebar_label: Status Page
slug: /use/console/status
description: Check whether Hippius is up at status.hippius.com. What each service covers, what the states mean, how to follow incidents by RSS, and how a script or an agent reads the status as JSON.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

[status.hippius.com](https://status.hippius.com) shows whether the Hippius services are working right now, for everyone. It's public, so you don't need an account, and it runs separately from the console.

Open it first when something fails. If a service you use isn't **Operational**, the problem is on our side and we're on it, so you don't need to change your keys or your code.

<Screenshot src="/img/console/status/overview.png" alt="The Hippius status page with all six services operational" dark raw />

## What each service covers

| Service | What stops working when it has a problem |
| --- | --- |
| **Object Storage (S3)** | Buckets, uploads and downloads at `s3.hippius.com`, in the console and in any S3 client. |
| **Arion** | The storage network underneath, where the data itself is kept. |
| **Registry** | Pushing and pulling container images on the [Hub](/use/console/hub). |
| **rpc.hippius.network** | The Hippius chain: sending hAlpha, [staking](/use/console/staking) and the [bridge](/use/console/bridge). |
| **Indexer** | Histories and charts that are read from the chain, such as your wallet's transaction history. Your tokens aren't affected. |
| **hipstats.com** | The public explorer. |

:::note Not listed on the status page yet
Drive, the console itself, Confidential Compute, the CDN and DNS have no line of their own. For Drive, Object Storage and Hub, the console shows a [banner](/use/console/overview#service-status-banners) on the product's page when there's a problem. For anything else, ask on [Discord](https://discord.hippius.com) or [open a ticket](/use/console/support).
:::

## What the states mean

| State | What it means | What to do |
| --- | --- | --- |
| **Operational** | It works. | If it fails only for you, see [Still not working?](#still-not-working) |
| **Performance Issues** | It works, but slower than usual. | Keep going. Let your client retry. |
| **Partial Outage** | Some requests fail. | Retry with a pause between attempts. |
| **Major Outage** | It's down. | Wait. Pause your jobs and start them again once it's back. |

**Last updated** is when a state last *changed*, not when we last checked. "2 weeks ago" beside **All systems operational** means nothing has changed for two weeks.

## Incidents and maintenance

Under the services, **Past incidents** lists the last 7 days, with what happened and each update we posted. <BgStyledText>Previous</BgStyledText> goes further back.

Planned maintenance is announced at the top of the page before it starts, with the time in UTC, how long it should take, and what will still work.

## Get told about problems

There are no email alerts yet. Add the RSS feed to a feed reader, or to a chat app that can follow feeds:

```text
https://status.hippius.com/rss
```

An empty feed means there are no incidents to report.

## Check the status from a script or an agent {#api}

The status is public JSON. No token is needed.

Is everything up?

```bash
curl -s https://status.hippius.com/api/status
```

```json
{"data":{"status":"operational","message":"All systems are operational."}}
```

Any `status` other than `operational` means at least one service has a problem.

One line per service (needs [`jq`](https://jqlang.org)):

```bash
curl -s https://status.hippius.com/api/components \
  | jq -r '.data[].attributes | "\(.status.human)\t\(.name)"'
```

```text
Operational	Object Storage (S3)
Operational	Arion
Operational	Registry
Operational	rpc.hippius.network
Operational	Indexer
Operational	hipstats.com
```

In a script, compare the number in `status.value` instead of the words: `1` is Operational, `2` Performance Issues, `3` Partial Outage and `4` Major Outage. This waits until Object Storage works again, checking once a minute:

```bash
until [ "$(curl -s https://status.hippius.com/api/components \
  | jq -r '.data[].attributes | select(.name == "Object Storage (S3)") | .status.value')" = "1" ]; do
  sleep 60
done
```

| Address | What it returns |
| --- | --- |
| `/api/status` | One state for everything. |
| `/api/components` | Each service with its state and when that last changed. |
| `/api/incidents` | Incidents. An empty `data` list means there are none. |
| `/api/schedules` | Planned and past maintenance. |

Answers carry `x-ratelimit-limit` (60) and `x-ratelimit-remaining`. Once a minute is often enough.

## Still not working? {#still-not-working}

If the page says **Operational** and it still fails for you, the cause is usually on your side of the account:

<Ordered>
  <li>Read the error's code. <code>active_account_required</code> and <code>public_exposure_locked</code> are about <a href="/use/console/billing#starter-and-pro">your plan</a>, and <code>401</code> is about your token or key.</li>
  <li>Check your balance on <a href="/use/console/billing">Plans & Billing</a>. An unpaid balance turns Object Storage read-only.</li>
  <li>For S3 clients, follow <a href="/use/troubleshooting">Object Storage troubleshooting</a>. For VMs, <a href="/use/compute/troubleshooting">Compute troubleshooting</a>.</li>
  <li><a href="/use/console/support">Open a ticket</a> with the time, the command and the full error text.</li>
</Ordered>

## Where to next

<Unordered>
  <li><a href="/use/console/support">Help & Support</a>: open a ticket with our team.</li>
  <li><a href="/use/console/overview">Overview</a>: the banners that show problems with your own products.</li>
  <li><a href="/use/troubleshooting">Object Storage Troubleshooting</a>: common errors and fixes.</li>
</Unordered>
