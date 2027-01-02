---
id: overview
title: Hippius Compute
sidebar_label: Overview
slug: /use/compute
description: What Hippius Compute is, what it costs, and how quotas, the 24-hour balance requirement and per-second billing work for virtual machines, managed PostgreSQL, managed Kubernetes, GitHub Actions runners and Confidential Sandboxes.
---

import Unordered from '@site/src/components/Unordered';

Hippius Compute runs your workloads on confidential virtual machines: their memory is encrypted by the processor, so the server they run on cannot read it. This page explains what you can run and how it is paid for. Read it before you launch your first machine.

:::info Open to every account
Virtual machines, managed databases, Kubernetes and GitHub Actions runners are open to every Hippius account. Billing is hourly, from your balance, and [quotas](/use/compute/billing#quotas) apply.
:::

## What you can run

Everything lives in the console under **Confidential Computing** in the sidebar.

| Product | What it is | Guide |
|---|---|---|
| **Virtual Machines** | Linux VMs you reach over SSH (zero-install `hippius compute vms ssh <vm_id>`, public IPv4, or browser terminal), from a list of distributions or ready-made applications — with managed hardware seal or Zero-KBS customer-held disk keys (`--sealed`). | [Virtual machines](/use/virtual-machines) · [Sealed VMs](/use/compute/sealed-customer-keys) |
| **Databases** | Managed PostgreSQL 16, 17 or 18, on one or three instances, backed up to your own Object Storage. | [Managed PostgreSQL](/use/compute/databases) |
| **Kubernetes** | Managed Kubernetes (RKE2) with three confidential control-plane nodes and worker pools. | [Managed Kubernetes](/use/compute/kubernetes) |
| **Runners** | Single-use VMs for your GitHub Actions jobs. | [GitHub Actions runners](/use/compute/runners) |
| **Hermes** | A Hermes AI agent on its own confidential VM, with pay-as-you-go model inference and encrypted backups. In the sidebar under **Hermes**. | [Hermes All-in-One](/use/compute/hermes) |
| **Confidential Sandboxes** | On-demand ephemeral or persistent (`--persistent`, `stop`/`start`) SEV-SNP VMs for AI agents and untrusted code with end-to-end TLS 1.3 mTLS and zero-knowledge promotion to a full VM (`hippius sandbox convert-to-vm`, `0.29+`). | [Confidential Sandboxes](/use/compute/sandboxes) |
| **App Engine** | Deploy a digest-pinned `docker-compose.yaml` into a sealed AMD SEV-SNP VM with attested RA-TLS (including HTTP/2 and gRPC via `x-hippius.tls.alpn`) that anyone can verify. | [App Engine](/use/compute/app-engine) · [Deploying](/use/compute/app-engine/deploy) · [Verifying](/use/compute/app-engine/verify) · [Migrate from Phala](/use/compute/app-engine/migrate-from-phala) |
| **Compute Usage** | What your compute costs, hour by hour, and the current price list. | [Billing and quotas](/use/compute/billing) |

## Which one do I use?

Sandboxes and VMs both run on confidential hardware. They differ in how long they live, how you reach them and who holds the disk key.

| | Sandbox | Persistent sandbox | Sandbox converted to a VM | VM | Sealed VM |
|---|---|---|---|---|---|
| **Use it for** | Untrusted code, agent tool calls, a build: minutes to hours | Agent work over several turns, paused in between | A prototype that outgrew its sandbox | A long-lived server | A long-lived server whose disk key only you hold |
| **Start it with** | `hippius sandbox create` | `hippius sandbox create --persistent`, then `sandbox stop` and `sandbox start` | `hippius sandbox convert-to-vm <sandbox_id>` | `hippius compute vms create` | `hippius compute seal init` once, then `hippius compute vms create --sealed` |
| **Cost** | Per second from `ready`: `nano` (1 vCPU, 2 GiB, 4 GiB disk) $0.020/hr with 10 h/month free after a $1 payment, `small` (1 vCPU, 4 GiB, 6 GiB disk) $0.039/hr | The same while it runs; no CPU billing while paused | Billed as a VM from then on. A `nano` sandbox becomes a Small VM (1 vCPU, 4 GB, 40 GB disk) at $0.0438/hr, about $32 a month | From $0.0438/hr for a Small VM (1 vCPU, 4 GB, 40 GB disk), **billed while stopped** | A VM flavor, billed from its first run until deleted, **including while stopped** |
| **Lifetime** | TTL from 60 s to 24 h, then destroyed and its disk erased | Pauses at its TTL; the disk is kept until you delete it | One command; the source sandbox is deleted unless you pass `--keep-sandbox` | Until you delete it | Until you delete it |
| **Access** | `hippius sandbox exec` and `cp`, and [`hippius sandbox forward`](/use/compute/sandboxes#ports) to a port on your own machine | The same as a sandbox | The same as a VM | SSH, public IPv4, firewall, [published ports](/use/compute/networking) | The same as a VM |
| **Disk key** | Erased when the sandbox is deleted | Kept while paused, erased when the sandbox is deleted | Held by Hippius's key broker, or only by you with `--sealed` | Held by Hippius's key broker, released only to a VM that passes attestation | **Only your 24-word vault.** Every boot waits until you unlock it |

The two `small` sizes are different machines: a `small` sandbox has a 6 GiB disk and costs $0.039 an hour, and a Small VM has a 40 GB disk and costs $0.0438 an hour. Guides: [Confidential Sandboxes](/use/compute/sandboxes), [convert a sandbox to a VM](/use/compute/sandboxes#converting-a-sandbox-to-a-vm), [Virtual machines](/use/virtual-machines), [Sealed VMs](/use/compute/sealed-customer-keys).

## What makes a VM confidential

Every VM runs inside an AMD SEV-SNP enclave. The processor encrypts the VM's memory with a key the host operating system never sees.

Before the VM's disk is unlocked, the VM proves what it is to a key service with a signed hardware report (attestation). The disk key is released only to a VM that passes that check, so the host can't read your disk either. Each VM's page has a **Confidential Computing** panel that shows the attestation result and, when it was recorded, the raw AMD SEV-SNP report.

When you delete a VM, its encrypted disk is crypto-erased: the key is destroyed, and the data can't be recovered.

Some secrets are generated for you and handed over once, so that only you hold them:

<Unordered>
  <li><strong>SSH keys.</strong> You only give us the public half. The browser terminal runs the SSH handshake in your browser, so your private key never reaches us.</li>
  <li><strong>Database credentials.</strong> The password, TLS certificates and backup key are shown once, at creation. We can't show them again or reset them.</li>
  <li><strong>The Kubernetes cluster key.</strong> It is generated in your browser, and we only ever see its public half. It is the only way to open your kubeconfig and your backups.</li>
  <li><strong>Customer-held VM disk keys (optional Sealed mode).</strong> With <a href="/use/compute/sealed-customer-keys">Sealed VMs (<code>--sealed</code>)</a>, Hippius's KBS holds zero disk key: your local 24-word BIP-39 vault verifies six AMD SEV-SNP and anti-rollback gates locally and seals the disk key share directly to guest SEV-SNP RAM over HPKE.</li>
</Unordered>

:::warning "Not recorded" is not "not confidential"
The attestation panel can say **Attestation evidence not recorded**. That only means no record is left to show. It doesn't mean the VM failed attestation: a VM that can't prove it runs on confidential hardware is refused at launch.
:::

## Regions

You can pin a VM to a country, or leave it on **Automatic (any region)** and let the network place it on any verified server. The region list in the create form shows only countries where a verified server has room right now, so it changes over time.

Each region is a two-letter country code (ISO 3166-1), such as `FR`. A Kubernetes cluster has to be pinned to one country, because its three control-plane nodes must be close to each other.

## Before you launch: quotas and your balance

Two checks run every time you launch something. You see both in the create form before you click.

**Quotas** cap how much your account can run at once: VMs, databases, clusters, vCPUs, memory, disk, public IPv4 addresses and runners. If a launch would go over a limit, it is refused. See [Quotas](/use/compute/billing#quotas) for the limits and how to raise them.

**The 24-hour balance requirement.** Your balance must cover 24 hours of everything you already run, plus what you are launching. This check applies to new VMs, databases, clusters and worker nodes, to public IPv4 addresses, to resizes that make a VM bigger, to turning on VM backups, and to runner jobs. It stops a new account from running up usage it can't pay for. See [The 24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement).

## How billing works

<Unordered>
  <li><strong>Per second.</strong> Usage is metered per second at the price in force, with a minimum of one minute for each VM.</li>
  <li><strong>From your balance.</strong> Compute is paid from your account balance in dollars. You top up on <a href="/use/console/billing">Billing</a>, and there is no monthly plan to buy.</li>
  <li><strong>From running to deletion.</strong> A VM is billed from the first time it runs until you ask to delete it. <strong>A stopped VM is still billed at its full price</strong>, because its server capacity stays reserved for it. Delete a VM to stop paying for it.</li>
  <li><strong>Charged hour by hour.</strong> Each hour of usage is charged from your balance on the Hippius chain, shortly after the hour ends.</li>
</Unordered>

| What | Price |
|---|---|
| VM | $18 per vCPU, $2.50 per GB of memory and $0.10 per GB of disk, per month, on the default NVMe OS disk. A Small VM (1 vCPU, 4 GB, 40 GB) is $32 a month, $0.0438 an hour. |
| Cheaper OS disks | The same Small VM is $27.60 a month on SSD and $17.16 on HDD, a slow tier for development and test, offered up to the Large size. See [OS disk tiers](/use/compute/billing#os-disk-tiers). |
| Dedicated disks | Whole physical disks for one VM: $2.50 (HDD), $5 (SSD) or $8 (NVMe) per TiB-month. See [Dedicated disks](/use/compute/dedicated-disks). |
| Confidential Sandbox | `nano` $0.020, `small` $0.039, `medium` $0.078 and `large` $0.155 an hour, per second from `ready`. See [Sizes and per-second rates](/use/compute/sandboxes#sizes-and-per-second-rates). |
| Public IPv4 | $0.005 an hour, about $3.65 a month, while attached. |
| VM backups | $6 per TB-month stored. Each full backup stores the whole disk size. |
| Outbound bandwidth | Not charged today. Inbound traffic is free. |
| Managed database | Its VMs plus 25%. |
| Managed Kubernetes | Its VMs plus $15 per cluster per month. |

Monthly figures are estimates over 730 hours. Prices can change: the **Prices** section of <a href="https://console.hippius.com/dashboard/billing/compute#prices">Compute Usage</a> is always current, and every create form shows the hourly and monthly price before you launch.

From the command line, `hippius compute public-prices` lists the prices (no sign-in), `hippius compute quota` your limits, and `hippius billing summary` what is being billed now. [Virtual machines](/use/virtual-machines#from-the-command-line) shows how to install it.

The details, including examples and what happens if your balance runs out, are in [Billing and quotas](/use/compute/billing).

**Working as a team.** You can invite people to run compute in your account, each with their own access per product. What they run is billed to your account. See [Shared accounts](/use/console/team).

## Where to next

<Unordered>
  <li><a href="/use/virtual-machines">Create your first virtual machine</a> and connect to it over SSH.</li>
  <li><a href="/use/compute/databases">Launch a managed PostgreSQL database</a>.</li>
  <li><a href="/use/compute/kubernetes">Create a Kubernetes cluster</a>.</li>
  <li><a href="/use/compute/sandboxes">Launch a Confidential Sandbox</a> with end-to-end mTLS, no VPN needed.</li>
  <li><a href="/use/compute/app-engine">Deploy a verifiable app with App Engine</a>.</li>
  <li><a href="/use/compute/troubleshooting">Troubleshooting</a>: what each refusal means and what to do.</li>
</Unordered>
