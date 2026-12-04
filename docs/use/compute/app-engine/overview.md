---
id: overview
title: App engine (beta)
sidebar_label: Overview
slug: /use/compute/app-engine
unlisted: true
displayed_sidebar: docsSidebar
description: Deploy a docker compose file into an AMD SEV-SNP confidential VM, and let anyone verify that the VM runs exactly that compose. Integrity of what runs, rooted in AMD. Beta.
---

import Unordered from '@site/src/components/Unordered';

The app engine runs a `docker-compose.yaml` you give it inside an AMD SEV-SNP confidential VM. The SHA-256 of your compose file becomes part of the VM's launch measurement, which the AMD processor signs. Anyone, whether you, your users or an auditor, can then check that this VM booted the published Hippius app image with exactly your compose file, byte for byte, and that its containers are the ones running.

What the app engine gives you is **"integrity of what runs, rooted in AMD"**.

:::warning Beta: integrity, not confidentiality from Hippius
The app engine is in beta. It proves **what runs**, not who can read it. In this phase **Hippius can still read your app's secrets and its volumes**. Don't put anything in an app that must stay hidden from Hippius.

The checks still leave a few things open, listed as [residuals](/use/compute/app-engine/verify#residuals) in every verdict. Until the first two are closed there is no public "verifiable" claim: treat a verdict as a strong signal, not a guarantee.
:::

## Who can use it

The beta is open to the accounts taking part in it. If your account is one of them, the console shows **Apps** under **Confidential Computing** in the sidebar. If you don't see it, the app engine isn't available on your account yet.

An app is a [compute VM](/use/compute) like any other, with two fixed minimums:

<Unordered>
  <li><strong>Minimum size: <code>small</code></strong> (<code>1 vCPU / 4 GB RAM / 40 GB NVMe</code>), so Docker and the pulled container images have room at every boot. Launching on a smaller size is refused with <code>409 app-flavor-too-small</code>.</li>
  <li><strong>Dedicated public IPv4 required.</strong> Every app gets a public IPv4 so anyone can reach and verify it. Passing <code>public_ip: false</code> is refused with <code>400 app-public-ip-required</code> (or <code>409 app-public-ip-unavailable</code> if public IPv4 is not offered), and detaching the address while the app lives is refused with <code>409 app-public-ip-required</code>.</li>
</Unordered>

An app is billed like a VM of the same size plus its public IPv4: there is no separate price. [Quotas](/use/compute/billing#quotas) and the [24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement) apply as for any VM.

## How it works

<Unordered>
  <li><strong>You write a compose file.</strong> It follows a strict subset of the compose format: images pinned by digest, double-quoted values, no variables. The console validates the file as you type and offers <strong>Fix it</strong> to rewrite a standard compose file into that subset. See <a href="/use/compute/app-engine/deploy#compose-requirements">compose requirements</a>.</li>
  <li><strong>Hippius launches a sealed VM</strong> from the published app image. The compose file's SHA-256 is written into the VM's measured boot parameters, so changing one byte of the file changes the measurement.</li>
  <li><strong>The runner inside the VM checks the file</strong> against that measured hash before it starts anything, pulls each image by its digest, and starts your services. It never starts part of an app: if a check fails, nothing runs, and the VM reports why.</li>
  <li><strong>The VM serves signed evidence</strong> in two ways:
    <Unordered>
      <li><strong>Plain HTTP on TCP port <code>9080</code></strong> (always on): serves an AMD-signed attestation report bound to a fresh caller nonce plus the runner's signed container observation (<code>channel_bound: false</code>).</li>
      <li><strong>RA-TLS on TCP port <code>9443</code> and <code>x-hippius.tls.port</code></strong> (when <code>x-hippius.tls</code> is configured): the runner generates a TLS key inside the VM, terminates TLS 1.3 for your app on <code>x-hippius.tls.port</code>, and serves fresh evidence (plus optional owner-authenticated logs over RA-TLS) on <code>9443</code> bound to that same TLS key. Verifying with <code>hippius-app-verify tls://&lt;ip&gt;:&lt;port&gt;</code> yields <code>channel_bound: true</code> and <code>spki_bound: true</code>.</li>
    </Unordered>
  </li>
  <li><strong>Anyone verifies</strong> that evidence in the browser (WebAssembly verifier on the console's <strong>Verify</strong> tab) or from the command line with <code>hippius-app-verify</code>, against AMD's root keys, the published app image and their own copy of the compose. See <a href="/use/compute/app-engine/verify">Verifying an app</a>.</li>
</Unordered>

## What a verdict proves, and what it doesn't

| Proven | Not proven in this phase |
|---|---|
| The VM runs on a genuine AMD SEV-SNP processor, with firmware at or above a minimum security level. | That Hippius can't read the app's secrets or volumes. Hippius can. |
| The VM booted the published Hippius app image, launched with exactly your compose file. | The history of the data in the volumes. The verifier sees what runs, not what the volumes hold or who wrote it. |
| The runner observed your compose's containers running, with the image digests the compose names, and no other container, when the report was made. | What your containers do at runtime. Code an image downloads, or loads from its volumes, is your app's own behaviour. |
| The report is fresh: it answers the value the verifier just sent. With `x-hippius.tls` and `hippius-app-verify tls://<ip>:<port>`, your TLS 1.3 connection is also proven to terminate inside that attested VM (`channel_bound: true`, `spki_bound: true`). | Which VM your connection reaches when you verify over plain HTTP (`:9080`) or in the browser (`channel_bound: false`), because a relay could forward a genuine VM's report. Configure `x-hippius.tls` and verify over `tls://` to bind the connection. |

## App VMs are sealed

An app VM is a black box: nobody logs in to it, you included, and nothing outside its compose changes what it exposes. You change what runs only by [updating the compose](/use/compute/app-engine/deploy#update-an-app) or approving a [guest component update](/use/compute/app-engine/deploy#guest-component-updates), both of which relaunch the VM.

Generic VM actions that would open a shell, alter exposure, or roll volume state back by hand are refused with `409 app-vm-sealed`:

<Unordered>
  <li><strong>No SSH or terminal.</strong> SSH keys are refused at launch (<code>400 app-field-not-allowed</code>), NetBird SSH stays off, there is no serial console, and <code>POST /api/compute/vms/&lt;vm_id&gt;/terminal-ticket/</code> returns <code>409 app-vm-sealed</code> (<code>action: "terminal"</code>).</li>
  <li><strong>Compose-managed firewall only.</strong> Inbound rules are derived automatically from the compose (<code>9080</code>, <code>9443</code> and <code>x-hippius.tls.port</code> when <code>tls</code> is set, plus published TCP ports). Manual edits via <code>PUT /api/compute/vms/&lt;vm_id&gt;/firewall/</code> return <code>409 app-vm-sealed</code> (<code>action: "firewall"</code>).</li>
  <li><strong>No edge routes or NetBird routing role.</strong> Publishing an edge exposure via <code>POST /api/compute/vms/&lt;vm_id&gt;/expose/</code> (<code>action: "expose"</code>) and assigning the VM as a private-network router via <code>POST /api/network/networks/&lt;id&gt;/routers/</code> (<code>action: "network"</code>) both return <code>409 app-vm-sealed</code>.</li>
  <li><strong>Automatic failover backups only.</strong> Scheduled <a href="/use/compute/vm-backups">backups</a> cover the app's volumes so <a href="/use/compute/vm-failover">automatic failover</a> can recover the VM if its host fails, while manual restore (<code>POST /api/compute/vms/&lt;vm_id&gt;/backups/restore/</code>) is refused with <code>409 app-vm-sealed</code> (<code>action: "restore"</code>) so volume data cannot be rolled back to an earlier point invisibly to verifiers.</li>
</Unordered>

Power operations (`start`, `stop`, `reboot`), power policy, resize and deletion work as for other VMs. A reboot replays the measured launch with the same compose and guest components; after a stop and start, a resize, a compose update or a guest component update, the VM relaunches and its launch measurement updates accordingly.

## Next steps

<Unordered>
  <li><a href="/use/compute/app-engine/deploy">Deploying an app</a>: compose requirements, <code>x-hippius</code> (RA-TLS and owner logs), validation and <strong>Fix it</strong>, secrets, firewall, runtime states, updates and guest components.</li>
  <li><a href="/use/compute/app-engine/verify">Verifying an app</a>: browser WebAssembly verification, RA-TLS CLI verification, owner logs over RA-TLS, raw API relays, verdicts and residuals.</li>
  <li><a href="/use/compute/app-engine/compose-rules">Compose rules reference</a>: every grammar rule and API refusal code.</li>
</Unordered>
