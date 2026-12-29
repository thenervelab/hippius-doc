---
id: hermes
title: Hermes All-in-One
sidebar_label: Hermes All-in-One
slug: /use/compute/hermes
description: Run a Hermes AI agent on its own confidential Hippius VM. Launch it from the console or hippius hermes, pick a model billed pay-as-you-go from your balance, set spend caps, connect through its HTTPS URL or the local tunnel, and keep encrypted snapshots of its state.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';

Hermes All-in-One runs a Hermes AI agent for you on its own confidential VM. The VM has no public IP and no SSH daemon. Model inference is built in: you pick a model, and what it uses is billed pay-as-you-go from your Hippius balance, with no API key to set up. The agent's state is backed up as encrypted snapshots.

Open it from the sidebar: **Hermes**. Launching and deleting instances needs Admin access to VMs on a [shared account](/use/console/team).

## Launch an instance

In the console, click <BgStyledText>Launch Hermes</BgStyledText>. From the command line, with [`hippius`](/cli) 0.32 or later:

```bash
hippius hermes models                      # the models and their price per million tokens
hippius hermes launch --name research-agent --secret-file hermes-pass.txt --yes
```

<Unordered>
  <li><strong>Size</strong>: <code>small</code>, <code>medium</code> (the default) or <code>large</code> (<code>--size</code>).</li>
  <li><strong>Region</strong>: leave <strong>Automatic (any region)</strong> selected for any region, or pick a country with free capacity; the console shows free units and marks sizes that cannot launch there <strong>Unavailable in CC</strong>. From the CLI, use a two-letter country code such as <code>FR</code> (<code>--region</code>), or leave it out for any region. After launch, the instance page shows the country where it was placed.</li>
  <li><strong>Model</strong>: the console defaults to <code>claude-sonnet-5-5</code> (<strong>Recommended</strong>); <code>hippius hermes launch</code> in <code>hippius</code> 0.33.0 and later defaults to <code>claude-opus-5-5</code> (0.32 defaulted to <code>claude-sonnet-5-5</code>). Pick another with <code>--model</code>. You can switch it later, from the instance's page or with <code>hippius hermes model VM_ID MODEL_ID</code>.</li>
  <li><strong>Spend caps</strong>: optional monthly and daily caps in USD (<code>--monthly-cap</code>, <code>--daily-cap</code>). See <a href="#inference-and-spend-caps">Inference and spend caps</a>.</li>
  <li><strong>Backups</strong>: a snapshot every hour, 6 hours (the default) or 24 hours, or manual only (<code>--backup-every 1h|6h|24h|off</code>).</li>
  <li><strong>Disk key</strong>: held by Hippius's key service, or only by you with <code>--sealed</code>, as for a <a href="/use/compute/sealed-customer-keys">Sealed VM</a>.</li>
</Unordered>

The launch spends money, so `hippius` asks for `--yes`. Its answer holds the one-time dashboard credential, **shown once**: from `hippius` 0.33.0, the `session_token` (or the `dashboard_password`, when that is the only one the instance sends), and the instance's `public_url` when direct access is on. `--secret-file` writes the credential to a new private file, and `--reveal` prints it instead. If you lose it, rotate it from the instance's page or with `hippius hermes rotate-password VM_ID --secret-file new-pass.txt --yes`.

## Connect to it

The public web link passes through Hippius's secure HTTPS gateway. Its **Connect** tab shows the **Server URL**. With **Direct Web & Desktop URL** on, click <BgStyledText>Open Hermes Web UI</BgStyledText> and sign in with username `admin` and the one-time session token as the password. For the Hermes Desktop or Mobile App, copy the same Server URL and Session Token. You can turn direct access off with the same toggle. Wait for the **Hermes is starting** status to clear before opening the Web UI.

For a local tunnel instead, run on your machine:

```bash
hippius hermes tunnel VM_ID
```

Then open http://127.0.0.1:9119 in your browser, or point the Hermes Desktop App at it, and sign in with the dashboard username and password. The tunnel speaks TLS 1.3 directly with the gateway inside the confidential VM, so Hippius doesn't see the traffic. It listens on your machine only: binding another address needs `--allow-lan`.

A machine already on your account's [private network](/use/compute/networking) can use the instance's private address instead, shown on its page.

## Inference and spend caps

Every model call is billed from your balance at the model's price per million tokens (`hippius hermes models`). The instance's page and `hippius hermes usage` show today's and this month's spend, tokens, and a breakdown per model.

Two caps stop a runaway agent loop. They apply across all your Hermes instances:

| Cap | Default |
|---|---|
| **Monthly** | $50, and at most $500 |
| **Daily** (scheduled routines) | $15 |

Only the account owner can change them, on the Hermes page (**Edit Spend Caps**) or with `hippius hermes caps --monthly 100 --daily 25 --yes`. `hippius hermes caps` alone shows the current caps. The daily cap cannot exceed the monthly cap.

You can also bring your own SayGM, Anthropic or OpenAI key from the instance's page. It is kept only in the instance's memory, and calls made with it carry no Hippius inference charge.

## Upgrade the runtime

When **Update available** appears, click <BgStyledText>Upgrade Now</BgStyledText>. Your current agent stays online while Hippius captures an encrypted snapshot, boots a new confidential VM, verifies its AMD SEV-SNP attestation and switches traffic with zero downtime (about 3 minutes). Your exact URL, spend caps, S3 backups and Session Token are preserved.

If an older VM cannot capture the live pre-upgrade snapshot, it stays online and unchanged. Nothing is erased unless you explicitly choose **Upgrade with Clean Disk (Keep URL)**. That starts the new VM with a clean `/var/lib/hermes` disk and a new one-time Session Token, while keeping your exact URL, spend caps, default model and existing S3 snapshots.

On instances that support it, the upgrade banner also offers **Upgrade target region**. It defaults to **Keep current**; choose another country only if you want the replacement VM placed there. The console checks capacity for the current size before starting.

## Backups and restore

Snapshots of the agent's state (`/var/lib/hermes`) are encrypted and stored in Hippius Object Storage. They are kept when you delete the instance.

The console shows the last backup's age, **First backup pending** or **Manual backups only**. A late scheduled backup gets a **Backup overdue** warning; click **Create Snapshot Now** to capture a restore point immediately.

<Unordered>
  <li><strong>Take one now</strong>: <BgStyledText>Create Snapshot Now</BgStyledText>, or <code>hippius hermes backup create VM_ID --yes</code>.</li>
  <li><strong>List them</strong>: <code>hippius hermes backup list</code>, across live and deleted instances.</li>
  <li><strong>Restore in place</strong>: overwrites a running instance's state with a snapshot. <code>hippius hermes restore VM_ID SNAPSHOT_ID --yes</code>.</li>
  <li><strong>Restore to a new instance</strong>: from the console, or <code>hippius hermes launch --restore-from SNAPSHOT_ID ...</code>.</li>
  <li><strong>Delete one</strong>: <BgStyledText>Delete</BgStyledText> beside the snapshot in the console, for live and archived instances. This permanently removes its encrypted backup from Hippius Object Storage and cannot be undone.</li>
</Unordered>

## Stop and delete

`hippius hermes stop VM_ID --yes` powers the instance off and ends its tunnel connections. A stopped instance stays billed for its reserved storage until you delete it. `hippius hermes start VM_ID` powers it back on, and `hippius hermes delete VM_ID --yes` deletes it and keeps its snapshots.
