---
id: vm-backups
title: VM Backups
sidebar_label: Backups
slug: /use/compute/vm-backups
description: Scheduled, encrypted backups of a Hippius VM's disk. Turn them on, choose how often they run, understand what a reboot does to them, restore a VM in place, and what they cost.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';

VM backups take encrypted copies of a VM's disk on a schedule, so you can put the VM back to an earlier point if something goes wrong: a bad upgrade, a deleted file, a broken configuration. Hippius stores and manages them for you.

## How VM backups work

<Unordered>
  <li><strong>The first backup is a full copy</strong> of the disk, taken while the VM runs. It took a little over 20 minutes for a 40 GB disk when tested. Later backups copy only what changed, and take much less.</li>
  <li><strong>The interval is how much data you can expect to lose.</strong> With a 1-hour interval and backups that succeed, a restore loses at most about the last hour of changes. If backups are failing or out of date, the latest restore point is older: watch the panel's state.</li>
  <li><strong>Backups are crash-consistent</strong>: like pulling the power cord at that moment. Databases and journaled file systems recover from that, but an application in the middle of writing a file may need to repair it.</li>
  <li><strong>Backups are kept 7 days.</strong> You can't change this.</li>
</Unordered>

:::warning A reboot starts a new chain
Every reboot, including a stop and start, starts a new chain: a new full backup follows the boot. Until it completes, the VM has no restorable backup from its current boot, and the panel shows **Out of date**. Backups from before the reboot can only be restored as a [rollback to an earlier boot](#restore-points-from-an-earlier-boot), which needs a VM created from a recent image. Avoid rebooting just before you might need to restore.
:::

## Turn on backups

**When you create a VM**, tick **Automatic backups** in the **Add-ons** step and choose how often they run. They turn on by themselves once the VM is running.

**On an existing VM:**

<Ordered>
  <li>Open the VM's page. The VM must be running and powered on.</li>
  <li>In the <strong>Backups</strong> panel, turn on <strong>Scheduled backups</strong>.</li>
  <li>Choose <strong>Back up every</strong>: 24 hours, 6 hours, 1 hour or 15 minutes.</li>
</Ordered>

You can change the interval the same way later. Backups are available for VMs launched from one of the standard images.

## From the command line

See [From the command line](/use/virtual-machines#from-the-command-line) to install and sign in to `hippius`.

```bash
hippius compute backups options                   # intervals, price per GB-month, regions with automatic failover
hippius compute backups policy update VM_ID --interval 3600 --yes   # turn on, or change the interval
hippius compute backups policy get VM_ID          # state, latest restore point, stored_bytes
hippius compute backups list VM_ID                # restore points: run_id, restorable, class
hippius compute backups restore VM_ID --run-id RUN_ID --yes
hippius compute backups restore-status VM_ID      # until status is done, failed or reverted
hippius compute backups policy delete VM_ID --yes # turn backups off
```

`--interval` is in seconds: `900`, `3600`, `21600` or `86400`. `vms create --backup-interval` turns backups on at launch.

In `policy get`, `state` is `pending` while the first backup runs, `ok` when up to date, `stale` when out of date and `disabled` when off. In `backups list`, restore only a point with `restorable: true`. A point of class `rollback` is from before the last reboot and also needs `--accept-rollback`.

## Check your backups

The **Backups** panel shows the state of your backups, the **Last restorable backup**, how much is **Stored**, and the **Price**.

| State | Meaning |
|---|---|
| **First backup running** | The first full copy of the disk is in progress. |
| **Up to date** | A recent restorable backup exists. |
| **Out of date** | No recent restorable backup, usually after a reboot, until the next full backup completes. |
| **Failing** | The latest backup attempt failed. The panel shows when and why. |
| **Off** | No backups are taken. |

The **Restore points** table lists each backup with when it was **Taken**, its **Kind** (**Full** or **Incremental**), its **Size** and its **Status**. Restore points are listed while the VM is running.

## Restore a VM

A restore puts the VM's disk back to a restore point. It happens in place: the VM keeps its id, its IP addresses and its billing.

<Ordered>
  <li>In <strong>Restore points</strong>, click <BgStyledText>Restore</BgStyledText> on the backup you want.</li>
  <li>Read the confirmation, then type the VM's name to confirm.</li>
  <li>Click <BgStyledText>Restore</BgStyledText>.</li>
</Ordered>

What happens next:

<Unordered>
  <li>The backup is downloaded while the VM keeps running.</li>
  <li>The VM is then stopped for a few minutes while its disk is swapped. The dialog tells you if it will take longer.</li>
  <li>The VM boots on the restored disk and returns to the power state it was in, running or stopped.</li>
  <li>The restore then shows <strong>Verifying</strong> for about 10 minutes, sometimes longer. The VM is already usable during that time: Hippius only keeps your previous disk aside until the restored one is confirmed.</li>
</Unordered>

:::danger Everything written after the restore point is lost
The disk goes back to the moment the backup started, the time shown as **Taken**. Like every backup, it is crash-consistent. Copy anything newer that you need off the VM before you restore.
:::

When tested with a 40 GB disk, the download took about 8 minutes, and the VM was then down for about 4 minutes.

A restore reboots the VM. So the restore points you had before it become **Earlier boot** points, and the state shows **Out of date** until the next backup completes.

Your current disk is kept until the restored VM is running. If the restore fails before then, the VM is left as it was, and the panel says **Restore failed — your VM was left unchanged**. If it says **Restore failed — contact support**, [contact support](/use/console/support).

Only one restore can run on a VM at a time, and you can't restore while the VM is being resized.

### Restore points from an earlier boot

Backups taken before the VM's last reboot are marked **Earlier boot**. Restoring them rolls the VM back across a reboot, which needs a VM created from a recent image. The console tells you if your VM can't do it. When it can, the dialog asks you to confirm the rollback, and you get an email when it is done. A VM can be rolled back at most once every 30 minutes.

### Offline encrypted backup export (`hippius compute backups export`)

For independent disaster recovery — especially on [Sealed VMs (`--sealed`)](/use/compute/sealed-customer-keys) where Hippius holds zero disk key — you can export a succeeded restore point's encrypted artifacts (`full.raw`, `inc.qcow2`, and `manifest.json`), verify their SHA-256 checksums, reconstruct a raw LUKS2 disk image locally, derive your 32-byte LUKS2 key offline, and mount the volume on any Linux machine with `sudo cryptsetup open` without Hippius. See [Offline Encrypted Backup Export & Linux `cryptsetup open` Recovery](/use/compute/sealed-customer-keys#step-5-offline-encrypted-backup-export--linux-cryptsetup-open-recovery).

## Failover

If the server running your VM dies, the VM can be restarted on another server in the same region from its newest backup of the current boot, manually by support or automatically if you turn on **Automatic failover** when you create the VM, or later **Automatically restart on another server if this server goes down** in the **Backups** panel. Automatic failover is offered in France and the Netherlands today, and no failover ever moves a VM to another region. Data written after that backup is lost, and a VM without backups can't be failed over. See [VM failover and high availability](/use/compute/vm-failover).

## Turn off backups

Turn off **Scheduled backups** and confirm with **Turn off**, or run `hippius compute backups policy delete VM_ID --yes`. No new backups are taken. The existing ones are kept for 7 days, then deleted. This also turns off [automatic failover](/use/compute/vm-failover#turn-on-automatic-failover-on-an-existing-vm), and turning backups back on doesn't turn it back on.

## What backups cost

Backup storage costs **$6 per TB-month**, billed on what your backups store, every full and incremental copy still kept:

<Unordered>
  <li><strong>Each full backup</strong> stores the whole disk at its full size, however much of it is used, because the disk is encrypted. A 40 GB disk makes a full backup of about 40 GB, even if it is nearly empty.</li>
  <li><strong>Each incremental backup</strong> stores only the blocks that changed since the previous one. Encryption and file-system journals add to what the guest writes, so it can be a few times larger.</li>
  <li><strong>After a reboot</strong>, a new chain starts with a new full backup. The previous chain is kept, and billed, for 7 more days.</li>
</Unordered>

Storage is measured every few minutes and billed by the hour. The current price is always in the [live price list](https://console.hippius.com/dashboard/billing/compute#prices), and the **Backups** panel shows it too.

Backups that are kept after you turn them off are billed until they are deleted. When you create a VM with backups, the [24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement) counts one full copy of its disk.

**Deleting the VM deletes its backups too**, so copy anything you need off the VM first. In testing, the backups could not be listed after the delete, and their storage stopped being billed within about 10 minutes.

## Why turning on backups can be refused

| Message | What to do |
|---|---|
| The VM must be running to turn backups on. | Start the VM, then try again. |
| Backups are available only for VMs launched from one of our standard images. | Backups can't be turned on for this VM. |
| This VM's disk is too large to be backed up for now. | Backups can't be turned on for this VM yet. |
| Backups are not available right now. | Try again later. |
| This VM has dedicated disks: it is pinned to its server and is not backed up. | A VM with [dedicated disks](/use/compute/dedicated-disks) can't have backups. Back its data up yourself. |
