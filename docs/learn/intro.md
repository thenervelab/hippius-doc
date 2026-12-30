---
id: intro
title: What is Hippius?
sidebar_label: What is Hippius?
slug: /learn/intro
description: Hippius in one page. Drive, Object Storage, CDN, Hub and Confidential Compute, how to sign in and pay, and how your data is stored on Arion.
---

# What is Hippius?

Hippius is a distributed cloud. It gives you **Drive**, encrypted file storage for people; **Object Storage**, S3-compatible object storage for apps and backups; **CDN**, to serve the files in your S3 buckets from edge locations; **Hub**, a registry for AI models and container images; and **Confidential Compute**, virtual machines and managed services that run in encrypted memory. One account and one balance pay for all of them, and new services join the same account as they launch.

## Products

| Product | What it does | Start here |
|---|---|---|
| **Drive** | Your files, encrypted on your device before upload. Sync folders, back up your phone's photos, share by link, and share whole drives with a team. Free plan of 10 GiB with Apple, Google or GitHub sign-in. | [Drive quickstart](/use/drive) |
| **Object Storage** | An S3-compatible API at `s3.hippius.com`. Works with the AWS CLI, rclone, boto3 and any S3 tool. Includes 10 GiB free private storage after $1 (2 GiB free at $0 on OAuth sign-in), then pay as you go at $6 per TiB per month with no egress fees. One-click migration from any S3 provider. | [Object Storage quickstart](/use/quickstart) |
| **CDN** | Serves the files in your Hippius Object Storage buckets from edge locations in France and Australia, over HTTPS. Custom domains, cache rules, purge, static website mode and a monthly spend cap per zone. Includes 50 GB/month of Europe egress and 1st custom domain free after $1; then $0.010 per GB in France, $0.060 per GB in Australia, $0.002 per 10,000 requests, $1 per additional custom domain per month. | [CDN guide](/use/cdn) |
| **Authoritative DNS** | Globally distributed authoritative DNS on `hippiusdns.com` with 64-pair anti-hijacking delegation, apex `ALIAS` flattening, offline ECDSA P-256 DNSSEC, and 1-click Edge CDN + WAF or Direct RA-TLS targets. 3 free zones ($0 OAuth or after $1; 50 at $5+). | [DNS guide](/use/dns) |
| **Hub** | Push and pull AI models with the stock Hugging Face tools (`hf`, `huggingface_hub`, `transformers`) and container images with docker. Serves the Hugging Face Hub API. Free plan with 10 GiB of private storage ($0 balance gate) and 100 GiB of public storage (after public exposure gate). | [Hub quickstart](/registry) |
| **Confidential Compute** | Confidential Sandboxes (10 h/month `nano` free after $1, then from $0.020/hr), Virtual Machines (including Zero-KBS Sealed VMs), App Engine, managed PostgreSQL, managed Kubernetes and GitHub Actions runners in hardware-encrypted memory on AMD SEV-SNP. Metered per second, charged hourly. | [Confidential Compute guide](/use/compute) |

## Where you use them

| Surface | What it's for | Guide |
|---|---|---|
| **Web console** | Our Cloud products: S3 keys and buckets, migrations, CDN zones, Hub, Confidential Compute, your balance and plans, team members, referrals, staking and the token bridge, support tickets. | [Console guide](/use/console/getting-started) |
| **Drive web app** | Drive in your browser at [drive.hippius.com](https://drive.hippius.com), with nothing to install: upload, preview, share links, shared drives, Trash, and your Drive plan. | [Drive web app guide](/use/drive/web) |
| **Desktop app** | Drive on Mac, Windows and Linux: sync folders, share from Finder, notifications. | [Desktop guide](/use/desktop/getting-started) |
| **Mobile app** | Drive on your phone: photo and video backup, browse, preview and share. On iPhone and Android. | [Mobile guide](/use/mobile/getting-started) |
| **Browser extension** | Screenshots and screen recording from the toolbar of Chrome or Edge, saved encrypted to your Drive with a share link copied for you. | [Extension guide](/use/browser-extension) |
| **Command line and code** | Any S3 client for Object Storage, the Hugging Face tools and docker for the Hub, the Management API for your account, the HCFS API for Drive. | [API reference](/use/api) |

## Signing in and paying

Sign in with Apple, Google or GitHub at [drive.hippius.com](https://drive.hippius.com) for Drive, or at [console.hippius.com](https://console.hippius.com) for everything else. It is the same account. A 12-word access key also signs in; an account created that way has no email address and no free Drive plan, so it needs a plan before its first upload. There is no email and password sign-in.

Everything is paid from one balance. Top up by card, Bitcoin, USDC, TAO, hAlpha or [gamma](/use/pay-with-gamma). Drive, Object Storage and Hub have plans; Object Storage can also be pay as you go, and CDN and Confidential Compute are pay as you go. [How paying works](/use/console/billing).

## How your data is stored

Storage runs on [Arion](/learn/storage-systems), the Hippius storage network. A file is erasure-coded into 30 pieces, 10 data and 20 parity, and placed on 30 independent miners. Any 10 pieces rebuild the file, so up to 20 machines can fail at once with no loss. Placement and miner rewards are recorded on the Hippius chain, a Substrate chain powered by Bittensor. You can watch the network live on [Hipstats](https://hipstats.com).

```
S3:     you → S3 API → gateway → validator → 30 pieces → miners
Drive:  you → encrypted on your device → chunks → same network
CDN:    visitor → edge location → your S3 bucket
```

What each product encrypts: Drive encrypts on your device and only you hold the key. Object Storage encrypts at rest, every chunk under its own key. Confidential Compute keeps a VM's memory encrypted by the processor while it runs. Hub private repositories are private by access control: only you and the keys you issue can pull them. To index a model, the Hub reads the header of the files you push, never the weights themselves.

## Running the network

Anyone can run a [storage miner](/earn/storage-miner) and be paid for the space and bandwidth they provide, or run a [validator](/earn/installing-validator). No GPU is needed for storage mining. [Compute miners](/learn/vm-computing) host the confidential virtual machines on AMD EPYC servers. Holders can also [stake](/use/console/staking) from the console.

## Next steps

- [Store your first file in Drive](/use/drive)
- [Create your first S3 bucket](/use/quickstart)
- [Serve a bucket through the CDN](/use/cdn)
- [Launch your first confidential VM](/use/compute)
- [Publish your first model on the Hub](/registry)
- [How Arion works in detail](/learn/storage-systems)
- [Run a miner](/earn/storage-miner)
- [Get help](/use/help-support)
