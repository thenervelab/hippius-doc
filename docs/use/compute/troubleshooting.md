---
id: troubleshooting
title: Compute Troubleshooting
sidebar_label: Troubleshooting
slug: /use/compute/troubleshooting
description: What Hippius Compute refusals and errors mean and what to do about them, from shared-account access, balance and quota refusals to failed launches, unpaid usage and API error codes.
---

import Unordered from '@site/src/components/Unordered';

When the console refuses something, it says why. This page groups the messages you are most likely to meet, what they mean, and what to do. Product-specific refusals are also listed on each product's page.

## I don't see a Compute product, or it says "No access"

Compute is open to every account. If you are working in someone else's account, the sidebar only shows the products you were given access to, and a page you weren't given says **No access to** followed by the product. Ask the account owner or a team manager for access, or switch back to your own account from the profile menu. An action you can see but not use needs a higher level: the page says which. See [Shared accounts](/use/console/team#what-a-member-can-do).

## "Not enough balance for this launch"

Your balance must cover 24 hours of everything you run, plus what you are launching. The message tells you how much to add. Top up from [Billing](/use/console/billing), then launch again. See [the 24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement).

If the message says your balance doesn't cover 24 hours of the compute **you already run**, you have to top up before you can launch anything, or delete what you no longer need.

**"Your balance could not be read just now"** means we couldn't check your balance. Nothing was launched. Try again in a moment.

## "This launch is over your compute quota"

The launch would take your account over one of its limits. The message names each limit, how much you use and how much the launch adds. Delete what you no longer need, or ask support to raise your limits. Stopped VMs count too. See [Quotas](/use/compute/billing#quotas).

## "No verified server in this region" or "No server can take this size"

There is no server with room for what you asked, where you asked for it.

<Unordered>
  <li>Pick another region, or <strong>Automatic (any region)</strong> for a VM.</li>
  <li>Pick a smaller size.</li>
  <li>Try again later: capacity changes.</li>
</Unordered>

A Kubernetes cluster always needs a region, because its three masters run in one country.

## "No public IPv4 address is free right now"

All public addresses are in use. Launch without one and attach it later from the VM's page, or try again later. You can still reach the VM from the browser with the **Console** tab.

## A VM launch failed

If a VM ends up **Failed**, its page explains why:

| Explanation | What to do |
|---|---|
| No verified server in this region right now. | Try another region. |
| No compute node can take this VM right now. | This is capacity, not your configuration. Try again shortly, or pick a smaller size. |
| No compute node has room for this size right now. | Try a smaller size, or again shortly. |
| No server with a disk of this VM's tier can take it right now. | Pick another [OS disk tier](/use/compute/billing#os-disk-tiers) or region, or try again later. |
| This OS disk tier is not offered right now. | Pick another OS disk tier. |
| No server has that many free dedicated disks of that size right now. | Ask for fewer or smaller [dedicated disks](/use/compute/dedicated-disks), or try again later. |
| That image is not available on the compute nodes. | Pick another image. |
| The compute node did not answer in time. | Nothing was charged. Try again. |
| The node could not prove it is running confidential hardware. | The launch was refused to protect you. Try again. |

A VM is only billed from the first time it runs. Delete a failed VM to remove it from your list: until then, it counts against your quotas.

## I can't connect over SSH

See [SSH troubleshooting](/use/virtual-machines#ssh-troubleshooting). In short: use the image's username, not `root`; check that the VM has a public IPv4 and a firewall rule allowing port 22 from your address; or use the browser **Console** tab.

## A power action is refused: "only a running VM can be powered"

The VM hasn't finished provisioning, or is being deleted. Wait until it is **Running**. If a resize or a restore is running, wait for it to finish.

## "This VM is being resized; delete it once the resize has finished"

A VM can't be deleted during a resize. Wait for the resize to end, then delete it.

## "Your account is being deleted"

New resources can't be created while your account deletion is pending. Cancel the deletion first if you want to keep using Compute.

## `hippius compute vms ssh` says "Permission denied (publickey)"

`hippius` runs your system's `ssh`. Pass the VM's private key with `--identity-file`, and check the username with `--user`. See [SSH troubleshooting](/use/virtual-machines#ssh-troubleshooting).

## A sealed VM does not come back after a reboot or resize

It is waiting for your key, even if the API says `running`. Run `hippius compute vms unlock <vm_id>`. See [Sealed VMs](/use/compute/sealed-customer-keys#step-3-unlock-after-start-reboot-or-host-maintenance).

## Error codes in API responses

If you call the API directly, refusals come with an HTTP status and, for most of them, a machine-readable code. It is in `code`, or in `error` with a sentence in `detail` for the public IPv4, firewall, resize and backup endpoints. `hippius` prints the same code under `error.details`. The most common:

| Code | HTTP status | Meaning |
|---|---|---|
| `compute_quota` | 409 | Over a quota. The body lists `exceeded`, `limits` and `used`. |
| `compute_runway` | 402 | Balance below 24 hours of compute. The body has `required_credits` and `balance`, in dollars. |
| (no code) | 503 | The balance couldn't be read. Retry. |
| `compute_arrears` | 402 | Unpaid compute usage; services are stopped. Top up. Only sent if services are ever stopped for unpaid usage, which isn't the case today. |
| `compute_arrears_suspended` | 409 | Paid; the database or cluster restarts within the hour. Same as above. |
| `account_deletion_pending` | 409 | The account is being deleted. |
| `no-free-public-ip` | 409 | No public IPv4 is free. |
| `public-ip-unavailable` | 503 | Public IPv4 can't be offered right now. |
| `vm-not-live` | 409 | The VM must be running for this action. |
| `firewall-changed` | 409 | The firewall rules changed since you read them. Read them again. |
| `resize-in-flight` | 409 | The VM is being resized. |
| `resize-cooldown` | 429 | The VM was resized a moment ago. `retry_after_s` says when to retry. |
| `job-in-flight` | 409 | Another operation is running on the VM. |
| `no-miner-at-tier` | 409 | No server in that region has the OS disk tier right now. Pick another tier or region. |
| `disk-tier-not-offered` | 409 | That OS disk tier isn't sold, or not for this size (HDD goes up to Large). Pick another tier. |
| `dedicated-pinned` | 409 | Dedicated disks were asked for with backups or failover. A VM with dedicated disks can't have them. |
| `dedicated-not-with-app` | 409 | Dedicated disks are offered on plain VMs only, not with an application. |
| `dedicated-disks-not-offered` | 409 | Dedicated disks aren't offered right now, or not to this account. |
| `dedicated-ack-required` | 400 | A launch with dedicated disks needs `pinned_ack: true`. |
| `no-operator` | 409 | The cluster can't run node operations. Create a new cluster to use worker pools. |

In an account you are a member of, refusals of the shared account itself are a `403` with codes such as `not_a_member` or `insufficient_grant`. They are listed in [Shared accounts](/use/console/team#for-developers-the-api).
