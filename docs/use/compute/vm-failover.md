---
id: vm-failover
title: VM Failover and High Availability
sidebar_label: Failover and high availability
slug: /use/compute/vm-failover
description: What happens to a Hippius VM when its server goes down. Failover from the latest backup, manual or automatic, what is kept and lost, and how to build high availability with several VMs and placement groups.
---

import Unordered from '@site/src/components/Unordered';

A VM's disk lives on the server that runs it, encrypted inside the confidential VM. If that server dies, the VM can be restarted on another server in the same region from its latest [backup](/use/compute/vm-backups). This is called a **failover**. It brings the VM back, but it is not high availability: the VM is down for several minutes and loses what it wrote since that backup.

## How failover works

<Unordered>
  <li><strong>The VM is restored from its newest backup</strong> of the current boot, on another server in the same region.</li>
  <li><strong>Data written after that backup is lost.</strong> The most you can lose (the recovery point objective, or RPO) is the backup interval you chose: 24 hours, 6 hours, 1 hour or 15 minutes. If backups were failing or out of date, the newest backup is older and you lose more.</li>
  <li><strong>No backups, no failover.</strong> A VM without a restorable backup can't be failed over. Turn on <a href="/use/compute/vm-backups#turn-on-backups">scheduled backups</a> on any VM you want to be able to recover.</li>
  <li><strong>No failover with dedicated disks.</strong> A VM with <a href="/use/compute/dedicated-disks">dedicated disks</a> is pinned to its server: it has no backups and is never failed over.</li>
  <li><strong>It takes a few minutes.</strong> A failover typically takes about 5 to 10 minutes for a 40 GiB disk.</li>
</Unordered>

:::warning After a reboot, wait for the first backup
A [reboot starts a new backup chain](/use/compute/vm-backups#how-vm-backups-work). Until its first full backup completes, the VM has no backup of its current boot, so it can't be failed over.
:::

### What is kept

<Unordered>
  <li>The same VM, with the same ID.</li>
  <li>The same size and the same region.</li>
  <li>Its public IPv4 address, if it has one. Public addresses belong to a region, and a failover stays in the VM's region, so the address moves with the VM.</li>
  <li>Its address on your private network (NetBird).</li>
</Unordered>

The VM's encryption keys are released to the new server only after it passes attestation, as at every boot. The old instance is permanently fenced: even if its server comes back, it can never run alongside the new one.

## Manual and automatic failover

There are two modes:

<Unordered>
  <li><strong>Manual</strong>, the default. When the server running your VM is confirmed dead, Hippius support can fail your VM over, for example after you <a href="/use/console/support">open a ticket</a>.</li>
  <li><strong>Automatic</strong>, opt-in, per VM. If the server dies, the VM is restarted on another compatible server in the same region from its latest backup. Detection takes about 30 minutes: the server must first stay silent for 15 minutes, then it takes up to 15 more minutes to prove it is dead. Only then does the restart start, and it takes a few minutes more.</li>
</Unordered>

### Where automatic failover is offered

Automatic failover needs a pair of compatible servers in the region, so that one can restart the VMs of the other, and backups stored in that region. Today, it is offered in France (FR) and the Netherlands (NL). `hippius compute backups options` lists the regions in `failover_auto_regions`:

| Region | Automatic failover |
|---|---|
| France (FR) | Offered. |
| Netherlands (NL) | Offered. |
| Australia (AU) | Not offered yet: backups of Australian VMs are kept outside the region. |
| United States (US) | Not offered yet: backups of US VMs are kept outside the region. |

In a region where it isn't offered, the console explains why next to the switch. Support can still fail a VM over manually if it has backups. More regions will offer automatic failover as servers are added to them.

### No cross-region failover

A failover never moves a VM to another region, automatically or by support:

<Unordered>
  <li><strong>Public IPv4 addresses are regional.</strong> A VM restarted in another region couldn't keep its address.</li>
  <li><strong>Backups stay in their region</strong>, for data residency. A VM's data isn't copied to another region to restart it there.</li>
</Unordered>

To survive the loss of a whole region, run your own redundancy across regions. See [High availability](#high-availability).

### Turn on automatic failover at creation

When you [create a VM](/use/virtual-machines#6-add-ons), turn on **Automatic backups**, then the **Automatic failover** switch under them. The switch is shown only once you pick a region where automatic failover is offered. In another region, the form says why instead. If you leave the region on automatic placement, it asks you to pick a region where it is offered.

The summary then lists **Automatic failover: On**. A VM launched with automatic failover is placed on a server that has a failover partner. Until the VM is running, the **Failover** section of its **Backups** panel says **Automatic failover was asked for at launch: it is turned on with the backups once the VM is running.** If it can't be turned on then, the section says why, for example **Automatic failover could not be enabled: …** followed by **Backups are on; failover stays manual.**

If the region can no longer offer automatic failover when you launch, the launch is refused with **Automatic failover can't be turned on for this launch**: launch without it, or pick another region.

### Turn on automatic failover on an existing VM

On the VM's page, in the **Backups** panel, the **Failover** section sits between **Scheduled backups** and **Restore points**. Turn on **Automatically restart on another server if this server goes down**. The switch is hidden when automatic failover isn't available at all.

Automatic failover needs at least one complete backup, a region where it is offered, and a server that has a failover partner. When it can't be turned on, the toggle is disabled and the console says why. Through the API, the reason is the blocker code in the last column:

| Message | What it means and what to do | API code |
|---|---|---|
| Turn on backups to use automatic failover. | Backups are off, and a failover restores the VM from its latest backup. [Turn on scheduled backups](/use/compute/vm-backups#turn-on-backups). | `backups-off` |
| Available once the first backup is complete. | There is no backup to restart from yet. Wait for the first full backup to finish. | `no-point` |
| Not offered in this VM's region yet. | The region's backups aren't stored in the region, as in Australia and the United States. Support can still fail the VM over manually. | `region-backups-not-local` |
| No pair of servers in this region can fail over yet. | The region has no two compatible servers that can restart each other's VMs. Support can still fail the VM over manually. | `no-failover-capable-host` |
| Not available on this VM's server: no compatible server in its region to restart it on. | The region can fail over, but the VM's own server has no failover partner. Support can still fail the VM over manually. To get automatic failover, launch a new VM with it turned on: it is placed on a server that has a partner. | `no-failover-peer` |
| Not available yet. | Automatic failover is turned off on the platform for now. | `disabled` |

Automatic failover is active only after the first full backup. Until then, and whenever one of these becomes true later, for example after a reboot, the toggle stays on but shows a warning such as **On, but not effective until the next backup completes.** The VM can't be failed over automatically until the cause is gone.

Turning off backups also turns off automatic failover. Turning backups back on doesn't turn it back on.

### From the command line

```bash
hippius compute vms create --flavor small --name web-1 --image ubuntu --region FR \
  --ssh-public-key-file ~/.ssh/id_ed25519.pub --backup-interval 900 --failover auto --yes
hippius compute backups policy update VM_ID --interval 900 --failover auto --yes   # existing VM
hippius compute backups policy get VM_ID      # failover_mode, failover_auto_eligible, failover_auto_blocker
hippius compute vms failovers VM_ID           # the VM's last 10 failovers
```

`--failover manual` turns automatic failover off. See [From the command line](/use/virtual-machines#from-the-command-line) to install and sign in.

### During and after a failover

While a failover runs, a banner at the top of the VM's page says **Restarting on another server**, from which backup, and whether it was started automatically or by Hippius support. If no server in the region has room for the VM, the banner says **Waiting for a server with capacity**: the failover waits and retries until one does. The VM's status shows each step, for example **Restarting on another server · Preparing**. You can't restore the VM from a backup or resize it until the failover is done.

If the original server comes back before the VM has been handed over to the new server, the failover is cancelled: nothing changes, the VM keeps running where it was, and no email is sent. The **Failover history** shows it as **Not needed, server came back**. Once the handover has started, the failover goes on even if the original server comes back.

Once it is done, the banner says **Restarted on another server**, with the backup used, for 7 days. The **Failover history** table in the **Backups** panel lists the VM's 10 most recent failovers: when it started, its type (**Automatic** or **By support**), its status, the backup used and how long it took.

Whichever the mode, you get an email once your VM has been failed over, saying when, why, and which backup was used. A cancelled failover sends no email.

## What failover costs

A failover doesn't change what you pay for the VM. It is billed once, continuously: the old server stops at the cutover, and the new one takes over. Backup storage is billed as usual; see [What backups cost](/use/compute/vm-backups#what-backups-cost).

## High availability

High availability is your responsibility. A single VM runs on one server, and a failover means minutes of downtime plus data lost back to the last backup. To keep a service up when a server dies, run it on several VMs, with your own load balancing and data replication between them, as on any cloud provider.

Failover never crosses regions (see [No cross-region failover](#no-cross-region-failover)). To survive a region outage, or to stay up while automatic failover isn't offered in your region:

<Unordered>
  <li><strong>Run several VMs</strong> across servers, with a <a href="#placement-groups">placement group</a>, and across regions.</li>
  <li><strong>Send traffic to the healthy ones</strong> with a load balancer or DNS failover, for example health-checked DNS records pointing at each VM's public IPv4.</li>
  <li><strong>Replicate your data</strong> between them, for example with database replication, so that losing one VM loses no data.</li>
</Unordered>

### Placement groups

A placement group keeps your VMs on different servers. Two VMs of the same account in the same placement group are never placed on the same server.

<Unordered>
  <li>Set it when you create a VM: in the <strong>Finalize details</strong> step, open <strong>Advanced options</strong> and fill in <strong>Placement group (optional)</strong>. From the command line, pass <code>--placement-group web-tier</code> to <code>hippius compute vms create</code>, and list your groups with <code>hippius compute placement-groups</code>. Through the API, it is the optional <code>placement_group</code> field. A name is 1 to 64 lowercase letters, digits and hyphens, for example <code>web-tier</code>. Any other name is refused.</li>
  <li>It is fixed at creation. You can't add a VM to a group, or move it to another, later.</li>
  <li>The form suggests the groups you already use, with how many VMs each has. When placement groups aren't available, the form has no <strong>Advanced options</strong>, and a launch that sets one is refused with <strong>Placement groups can't be used right now</strong>: launch without a placement group, or try again later.</li>
  <li>If no server can take the VM apart from the other VMs of its group, the launch fails with <code>placement-anti-affinity-unsatisfiable</code>. Launch it in another group, or without one.</li>
</Unordered>

:::note A different server is not a different datacenter
A placement group only guarantees different servers. Two servers can be in the same datacenter, and a datacenter outage can take both down.
:::
