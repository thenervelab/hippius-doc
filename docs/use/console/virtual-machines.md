---
id: virtual-machines
title: Virtual Machines
sidebar_label: Virtual Machines
slug: /use/console/virtual-machines
description: Where to find virtual machines, apps, managed PostgreSQL, managed Kubernetes, GitHub Actions runners, sandboxes and compute usage in the Hippius Console. The full guides are in the Compute section.
---

import Unordered from '@site/src/components/Unordered';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';

Virtual machines and the other Compute products live in the console under **Confidential Compute** → <BgStyledIconWithText text="Virtual Machines" icon="SidebarVm" />. Every VM runs inside an AMD SEV-SNP enclave, so the host can't read its memory or its disk.

Compute is open to every account. It's billed by the hour from your [balance](/use/console/billing). The sidebar group has seven pages:

| Page | What you do there | Guide |
| --- | --- | --- |
| **Virtual Machines** | Create a VM, connect to it, and manage its disks, network and backups. | [Virtual machines](/use/virtual-machines) |
| **Apps** | Run a docker compose file that anyone can check. | [App Engine](/use/compute/app-engine) |
| **Databases** | Managed PostgreSQL. | [Databases](/use/compute/databases) |
| **Kubernetes** | Managed clusters. | [Kubernetes](/use/compute/kubernetes) |
| **Runners** | GitHub Actions jobs on single-use VMs. | [Runners](/use/compute/runners) |
| **Sandboxes** | One VM per agent task. | [Sandboxes](/use/compute/sandboxes) |
| **Usage** | What each resource cost, hour by hour. | [Compute billing](/use/compute/billing) |

Everything here also works from a terminal with [`hippius`](/cli/commands).

More guides from the [Compute](/use/compute) section:

<Unordered>
  <li><a href="/use/compute">Compute overview</a>: quotas, the 24-hour balance requirement and billing.</li>
  <li><a href="/use/compute/networking">Public IPv4 and firewall</a>.</li>
  <li><a href="/use/compute/dedicated-disks">Dedicated disks</a>: whole physical disks for one VM.</li>
  <li><a href="/use/compute/vm-backups">VM backups</a>.</li>
  <li><a href="/use/compute/hermes">Hermes</a>: a private AI agent, in its own place under <strong>Cloud</strong> in the sidebar.</li>
  <li><a href="/use/compute/troubleshooting">Compute troubleshooting</a>.</li>
</Unordered>
