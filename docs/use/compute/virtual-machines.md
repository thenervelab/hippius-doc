---
id: virtual-machines
title: Virtual Machines
sidebar_label: Create and connect
slug: /use/virtual-machines
description: Create a confidential virtual machine on Hippius, add your SSH keys, connect over SSH or from the browser, and start, stop, reboot or delete it.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';

A Hippius virtual machine is a Linux server that runs inside an AMD SEV-SNP enclave, so the host can't read its memory or its disk. This guide takes you from an SSH key to a running VM you are logged in to. It takes about ten minutes, most of it waiting for the VM to boot.

Open VMs from the sidebar: **Confidential Computing** → <BgStyledIconWithText text="Virtual Machines" icon="SidebarVm" />. The page has three tabs: **Instances** (your VMs), **Templates** (the sizes you can launch) and **SSH Keys** (the public keys saved to your account).

:::info Before you start
<Unordered>
  <li>Your balance must cover 24 hours of your compute, including the new VM. The create form tells you if it doesn't. See <a href="/use/compute/billing#the-24-hour-balance-requirement">the 24-hour balance requirement</a>.</li>
  <li>You need an SSH key pair. If you don't have one, generate it first (next section).</li>
</Unordered>
:::

## Generate an SSH key pair with ssh-keygen

Your VM has no password login: you sign in with an SSH key. The key pair has two halves. The **private key** stays on your computer, and you give Hippius the **public key**.

On macOS, Linux or Windows (PowerShell), run:

```bash
ssh-keygen -t ed25519
```

Press Enter to accept the default location (`~/.ssh/id_ed25519`, or `C:\Users\YOUR_NAME\.ssh\id_ed25519` on Windows). You can set a passphrase to protect the private key.

Then print the public key and copy the whole line:

```bash
cat ~/.ssh/id_ed25519.pub
```

On Windows PowerShell, use `type $env:USERPROFILE\.ssh\id_ed25519.pub` instead. The line starts with `ssh-ed25519`.

:::warning Use an ed25519 or RSA key
Saved keys must be OpenSSH public keys of type `ssh-ed25519`, `ssh-rsa`, `ecdsa-sha2-nistp256` (or `-nistp384`, `-nistp521`), or a security key (`sk-ssh-ed25519@openssh.com`, `sk-ecdsa-sha2-nistp256@openssh.com`). Never paste your private key anywhere: it is the only way into your VM, and nobody, Hippius included, can recover or reissue it.
:::

## Create a virtual machine

On the **Instances** tab, click <BgStyledText>+ New VM</BgStyledText>. The create page is one form in numbered steps, with a **Summary** panel that keeps the price, your quota and your balance up to date as you choose.

### 1. Choose an image

Pick what the VM starts from. Use the switch at the top of the step to choose between:

<Unordered>
  <li><strong>Distributions</strong>: a plain Linux distribution, such as Ubuntu, Debian or Fedora. The list comes from the images available right now. <strong>Size default</strong> boots the image the chosen size uses by default.</li>
  <li><strong>Applications</strong>: software that is installed and configured for you on first boot, such as WordPress. An application picks its own image, and may need a minimum size. When you select one, its settings appear below it.</li>
</Unordered>

Some applications are **managed services**: Hippius administers the machine, so it has no shell and takes no SSH key. The form tells you when that is the case.

### 2. Choose a region

Leave **Automatic (any region)** to let the network place the VM on any verified server, or pick a country to pin it there. Only countries with a verified server that has room right now are listed.

Under the list, the form tells you whether your choice can launch now. If a region is tight, launching may take longer. If no server in the region can take the size you chose, pick another region or a smaller size.

### 3. Choose a size

Each size card shows its vCPUs, memory (RAM), disk and its price per hour and per month. The **Templates** tab lists the same sizes. Select a size to see its price broken down into vCPU, memory and disk.

A size can be greyed out. **Coming soon** means it isn't available yet. **Too small for** an application means the application needs a bigger size. The region message means no server in that region can take it right now.

:::note The disk can't grow later
You can [resize](/use/compute/resize) the vCPUs and memory of a VM later, but its disk keeps the size it was launched with. Pick a size whose disk is big enough.
:::

### 4. Choose the OS disk

Pick the tier of the disk the VM boots from. It can't be changed after launch. Each card shows the hourly price of the chosen size on that tier, and how much less it costs than NVMe.

<Unordered>
  <li><strong>NVMe</strong>: the fastest disk, and the default.</li>
  <li><strong>SSD</strong>: slower than NVMe, and cheaper.</li>
  <li><strong>Budget HDD (slow)</strong>: slow, shared HDD storage, the cheapest. For sandboxes, development and test VMs, not for production or databases. It is offered up to the Large size, and never chosen for you.</li>
</Unordered>

A tier can be greyed out with the reason, for example when no server in the region has room on it. If you pick a size bigger than Large while Budget HDD is selected, the form switches the OS disk back to NVMe and says so. See [OS disk tiers](/use/compute/billing#os-disk-tiers) for the prices.

### 5. Authentication

Select every SSH key that should be able to log in. Each selected key can log in as the VM's default user. Saved keys show their name and fingerprint.

To add a key here, click **Add new key**, give it a name (for example `laptop`), paste the public key and click <BgStyledText>Save and select</BgStyledText>. It is saved to your account for next time.

You can select up to 20 keys per VM. You must select at least one, unless you picked a managed service.

### 6. Add-ons

These are optional. Each one is added to the price in the summary.

<Unordered>
  <li><strong>Automatic backups</strong>: encrypted copies of the disk, kept 7 days, taken at the interval you choose. They turn on once the VM is running. Without backups, the VM can't be restored, or <a href="/use/compute/vm-failover">restarted on another server</a> if its server fails. See <a href="/use/compute/vm-backups">VM backups</a>.</li>
  <li><strong>Automatic failover</strong>: shown under the backups once they are on, in a region where it is offered (France and the Netherlands today). If the VM's server fails, the VM restarts on another server from its latest backup, so you can lose up to one backup interval of data, more if backups were failing. It is active after the first full backup. See <a href="/use/compute/vm-failover#turn-on-automatic-failover-at-creation">Turn on automatic failover at creation</a>.</li>
  <li><strong>Public IPv4</strong>: a dedicated public address for this VM. Inbound traffic is blocked unless a firewall rule allows it. It is off by default.</li>
  <li><strong>Open SSH (port 22) to the internet</strong>: shown once you tick Public IPv4, and on by default. It creates a firewall rule named <code>SSH (opened at launch)</code> that lets anyone reach port 22. Ping (ICMP) is always allowed. You can restrict or delete that rule later; see <a href="/use/compute/networking#restrict-ssh-to-your-own-address">Restrict SSH to your own address</a>.</li>
  <li><strong>Dedicated disks</strong>: whole physical HDD, SSD or NVMe disks for this VM only, up to 8, for bulk storage you make redundant yourself. They pin the VM to its server: no backups, no migration and no failover. Offered on plain VMs, within your dedicated-disk quota. See <a href="/use/compute/dedicated-disks">Dedicated disks</a>.</li>
</Unordered>

Without a public IPv4, the VM can't be reached from the internet. You can still connect from your terminal with zero-install OpenSSH (`hippius compute vms ssh <vm_id>`, CLI `0.29+`) or open a shell from the browser, and you can attach an address later. See [Public IPv4 and firewall](/use/compute/networking).

### 7. Finalize details

Give the VM a **Name** of up to 64 characters, such as `web-1`.

To keep VMs of the same service on different servers, open **Advanced options** under the name and give them the same **Placement group**. It can't be changed after launch. See [Placement groups](/use/compute/vm-failover#placement-groups).

### Review and launch

Check the **Summary** panel. It lists the image, region, size, SSH keys, add-ons and the total per hour and per month. Below that it shows your quota after the launch and your balance.

If your balance doesn't cover 24 hours of your compute with this VM, the form says so and holds the button. Top up from the link it shows, then come back. See [the 24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement).

Click <BgStyledText>Create VM</BgStyledText>. The console says **Virtual machine launching** and opens the VM's page.

## Follow the boot

The VM's status starts at **Pending**, then moves to **Provisioning** and **Running**. The **Boot Phase** goes from **Booting** to **Disk unsealed** (the VM passed attestation and its encrypted disk was unlocked) and then to **Running** (or, on a [Sealed VM](/use/compute/sealed-customer-keys) where you hold the disk key, pauses at **Waiting for your key** / `awaiting_guardian` until unlocked via `hippius compute vms unlock <vm_id>` or `hippius compute seal agent`). A first boot usually takes a few minutes.

**Running** doesn't mean SSH answers yet. With a public IPv4, the path from the internet opens up to about a minute later. Through the API, wait until `network_ready` is `true` on `GET /api/compute/vms/VM_ID/` (it is `null` without a public IPv4): from then on, the ports your firewall opens are reachable as soon as something listens on them. The SSH server can take a few more seconds after a boot, so retry for a little while.

In the API, `status` is the VM's lifecycle and stays `running` while the VM is stopped: a stopped VM is still billed. Whether the VM is on is `power_state`: `running`, `stopping`, `stopped` or `starting`. Read `power_state` to know if the VM is powered off.

If the launch fails, the VM's page says why and what to try, for example another region or a smaller size. Nothing is billed for a VM that never ran. See [Troubleshooting](/use/compute/troubleshooting#a-vm-launch-failed).

## Connect to your VM via SSH

There are four ways in:

<Unordered>
  <li><strong>Zero-install CLI SSH (<code>hippius compute vms ssh &lt;vm_id&gt;</code>, CLI <code>0.29+</code>)</strong>, directly from your terminal using standard OpenSSH — with <strong>no paid public IPv4 and no local VPN or private-overlay client required</strong>.</li>
  <li><strong>Over SSH, through the VM's public IPv4</strong>, if you added one and port 22 is open.</li>
  <li><strong>From the browser</strong>, with the <strong>Console</strong> tab on the VM's page. This works without a public IP.</li>
  <li><strong>From your private network</strong>, for example from another of your VMs.</li>
</Unordered>

### Find the username

Sign in as the image's default user, **not `root`**. It depends on the distribution:

| Image | Name for `--image` | Username |
|---|---|---|
| Ubuntu | `ubuntu` | `ubuntu` |
| Debian | `debian` | `debian` |
| Fedora | `fedora` | `fedora` |
| CentOS Stream 10 | `cs10` | `cloud-user` |

The images on offer change. `hippius compute images` lists them, each with its `default_user`.

The browser terminal fills the right username in for you. The default user can use `sudo`.

### Connect with zero-install CLI SSH (CLI `0.29+`) {#connect-with-zero-install-cli-ssh}

Once your VM is **Running** and enrolled on your private network, run [`hippius`](/cli/usage) (`0.29+`) from any macOS, Linux, or Windows terminal or CI runner — without buying a public IPv4 (`$0.005/hr`) and without installing any local VPN or private-overlay daemon. `hippius` uses your system's `ssh`, which offers your default keys. Pass `--identity-file` if the VM's key is somewhere else:

```bash
# Interactive OpenSSH session (defaults to the VM's default user, e.g. ubuntu)
hippius compute vms ssh <vm_id>

# Specify a custom SSH private key, username, local port forward, or one-off remote command
hippius compute vms ssh <vm_id> --identity-file ~/.ssh/id_ed25519 --user ubuntu
hippius compute vms ssh <vm_id> --port-forward 8080:127.0.0.1:8000
hippius compute vms ssh <vm_id> -- uname -a
```

`hippius compute vms ssh <vm_id>` mints a single-use 60-second signed ticket via `POST /api/compute/vms/<vm_id>/ssh-ticket/` and invokes your local system `ssh` client with `-o ProxyCommand="hippius compute vms ssh-proxy <vm_id>"` (passing zero API tokens in process `argv`). The OpenSSH handshake and session are encrypted end-to-end between your machine and `sshd` inside the enclave, with host-key pinning via `host_key_fingerprint` (or TOFU `~/.config/hippius/vm_ssh/known_hosts`, mode `0600`).

### Connect over the public IPv4

Copy the address from **IP Address** on the VM's page (**Copy Public IP**), then run:

```bash
ssh ubuntu@203.0.113.10
```

Replace `ubuntu` with your image's username and `203.0.113.10` with your VM's address. If your private key is not in the default location, add `-i`:

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@203.0.113.10
```

### Connect from the browser

Open the VM's page and click the **Console** tab (or **Access Console** in the VM's menu on the Instances tab).

<Ordered>
  <li>Paste the private key that matches one of the VM's public keys, or click <strong>Choose key file</strong>.</li>
  <li>Under <strong>Advanced</strong>, check the <strong>Username</strong>, and enter the <strong>Key passphrase</strong> if your key has one.</li>
  <li>Click <BgStyledText>Connect</BgStyledText>.</li>
</Ordered>

The SSH handshake runs in your browser tab. Hippius relays encrypted traffic it can't read, and your key is kept in memory only and discarded when you leave the page. Ed25519, RSA and ECDSA private keys work.

The Console tab is only available once the VM is running and on your private network. It isn't available while the VM is resized, and managed services have no shell.

### Connect from your private network

Every VM joins your account's private network when it first boots. The VM's page shows its address on that network (**Copy Overlay IP**). Your other VMs and services on the same network can reach it there, for example with `ssh ubuntu@<overlay IP>` from another of your VMs.

### SSH troubleshooting

**Permission denied (publickey).** Check the username first: logging in to a Fedora VM as `ubuntu` fails with this same error. Then check that you are using the private key that matches one of the public keys you selected at launch. On macOS and Linux, the private key file must not be readable by others: `chmod 600 ~/.ssh/id_ed25519`.

**Connection timed out.** Check that the VM is **Running**, that it has a public IPv4, and that a firewall rule allows port 22 from your address. See [Public IPv4 and firewall](/use/compute/networking).

**No public IP.** Run `hippius compute vms ssh <vm_id>` (CLI `0.29+`), use the Console tab in your browser, or attach a public IPv4 from the VM's page.

## Manage saved SSH keys

The **SSH Keys** tab lists the public keys saved to your account. Click <BgStyledText>+ New SSH Key</BgStyledText> to add one: give it a name, paste the public key and save it. You can save up to 10 keys.

A saved key can't be edited, only deleted. Deleting a key doesn't remove it from VMs that already have it. Changing the keys on a VM is done inside the VM, in the default user's `~/.ssh/authorized_keys` file.

## Start, stop and reboot

Use the **VM Controls** card on the VM's page, or the VM's menu on the Instances tab:

<Unordered>
  <li><strong>Stop</strong> powers the VM off. Its disk, its addresses and its private network address are kept.</li>
  <li><strong>Start</strong> powers a stopped VM back on.</li>
  <li><strong>Reboot</strong> restarts it.</li>
</Unordered>

These actions are only available on a VM that has finished provisioning. Managed services can't be powered from here.

:::warning A stopped VM is still billed
A stopped VM keeps its server capacity reserved, so it is billed at its full price. The list marks stopped VMs **Billed while stopped**. Delete the VM to stop paying.
:::

## When the VM powers itself off

Each VM has a setting for what happens when its own operating system powers off, with `sudo poweroff`, `shutdown -h now` or a script that ends with a poweroff:

<Unordered>
  <li><strong>Restart it</strong> (the default): the VM is started again automatically.</li>
  <li><strong>Leave it stopped</strong>: the VM stays stopped, exactly as if you had pressed <strong>Stop</strong>, and the console marks it <strong>Stopped by its operating system</strong>. It keeps its disk, its addresses and its server, and it is billed like any stopped VM, at its full price (see <a href="/use/compute/billing#what-is-billed">What is billed</a>). Press <strong>Start</strong> to bring it back.</li>
</Unordered>

From the command line:

```bash
hippius compute vms power-policy get VM_ID
hippius compute vms power-policy update VM_ID --on-guest-poweroff stop   # or restart
```

After a power-off from inside the VM with `stop` set, `hippius compute vms get VM_ID` shows `power_state: stopped` and `stop_reason: guest-poweroff`. This can take a few minutes to show. `status` stays `running`.

**Leave it stopped** suits one-shot batch jobs and CI workloads that power off when they are done. If the VM's server or hypervisor crashes, the VM is always restarted, whatever the setting.

Choose it when you create the VM, under **Advanced options**, or change it later in the **When the VM powers itself off** card under **VM Controls** on the VM's page. The VM must be running to change it. A change applies to the running VM without a reboot. It may show as pending for a moment, until the server confirms it. Managed services, which have no power controls, don't have this setting.

If the VM's server doesn't support **Leave it stopped** yet, the console says so and the VM keeps restarting for now. A new VM created with **Leave it stopped** is placed only on a server that supports it. If none can take it right now, the creation fails with a message saying so.

## Delete a VM

Open the VM's menu and choose **Delete**, then confirm with <BgStyledText>Delete Instance</BgStyledText>.

Deleting is permanent:

<Unordered>
  <li>The encrypted disk is crypto-erased. The data can't be recovered.</li>
  <li>The VM's public IPv4, if it has one, is released with the VM and goes back to the pool, so you don't need to detach it first. It is billed until then. You may not get the same address again.</li>
  <li>Billing for the VM stops when you ask to delete, not when the teardown finishes. The VM's backups are removed too, and are billed until they are gone.</li>
</Unordered>

You can't delete a VM while it is being resized. Wait for the resize to finish.

## From the command line

[`hippius`](/cli), the Hippius command line, does everything on this page. Install it and sign in once:

```bash
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh   # or see /cli
hippius auth login                   # opens the console in your browser
```

On a server or in CI, create an API token in the console's settings and set it as `HIPPIUS_TOKEN` instead. Your balance must cover the [24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement), and you need the SSH key pair from [above](#generate-an-ssh-key-pair-with-ssh-keygen).

### Launch

Run `vms create` with `--dry-run` in place of `--yes` first: it prints the request and sends nothing.

```bash
hippius compute flavors                    # sizes and monthly prices
hippius compute images                     # image names and each one's default user
hippius compute regions
hippius compute vms create --flavor small --name web-1 --image ubuntu --region FR \
  --public-ip --open-ssh --ssh-public-key-file ~/.ssh/id_ed25519.pub --yes
hippius compute vms get VM_ID              # until status is running and network_ready is true
```

`vms create` prints the `vm_id`. In a terminal it waits until the VM is running. In a script or a pipe it returns at once, unless you pass `--wait`. A first boot took about two minutes when tested, and the public address opened about a minute after that. `network_ready` stays `null` on a VM with no public IPv4.

Then sign in:

```bash
hippius compute vms ssh VM_ID              # no public IP needed
ssh ubuntu@PUBLIC_IP                       # through the public IPv4 (public_ip in vms get)
```

Flavor codes are lowercase (`small`, not `SMALL`, which `hippius` refuses before sending anything). Without `--image`, the size's default image is used; pass one to know which image, and so which SSH user, the VM gets. `--os-disk-tier ssd` or `hdd` picks a cheaper OS disk, fixed for the VM's life. Not every region has every tier: check with `hippius compute feasibility --flavor small --region FR --os-disk-tier ssd`. HDD is slow shared storage for development and test, not for production or databases, and offered only up to the Large size.

:::warning `hippius` opens no port unless you ask
A VM launched with `--public-ip` from `hippius` gets no firewall rule, so every port is closed. `--open-ssh` opens port 22 right after the launch, as above, and `--open-port 443` (repeat it for more) opens another TCP port. Both accept every IPv4 address, and the VM that `vms create` prints then carries `firewall`, the rules it sent. To limit who can connect, leave them out and use `hippius compute firewall update` with a rules file: see [Public IPv4 and firewall: From the command line](/use/compute/networking#from-the-command-line).
:::

### Add-ons and options

The create form's options are flags of `vms create`:

| Option | Flag |
|---|---|
| Automatic backups | `--backup-interval 3600` (seconds: `900`, `3600`, `21600` or `86400`) |
| Automatic failover | `--failover auto`, with `--backup-interval` and a region that offers it |
| Placement group | `--placement-group web-tier` (`hippius compute placement-groups` lists yours) |
| Leave stopped on power-off | `--on-guest-poweroff stop` |
| Dedicated disks | `--dedicated-disk 1000:nvme`, see [Dedicated disks](/use/compute/dedicated-disks) |
| Sealed VM | `--sealed`, see [Sealed VMs](/use/compute/sealed-customer-keys) |

### Saved SSH keys

`--ssh-public-key-file` installs a key on one VM without saving it. To save a key to your account and reuse it:

```bash
hippius compute ssh-keys create --name laptop --public-key-file ~/.ssh/id_ed25519.pub --yes
hippius compute ssh-keys list              # shows each key's id
hippius compute vms create --flavor small --ssh-key-id KEY_ID --yes
hippius compute ssh-keys delete KEY_ID --yes
```

### Manage, check and delete

```bash
hippius compute vms list
hippius compute vms stop VM_ID --yes       # still billed
hippius compute vms start VM_ID
hippius compute vms reboot VM_ID --yes
hippius compute vms attestation VM_ID      # did it boot as a confidential guest
hippius compute public-ip create VM_ID --yes   # attach a public IPv4 later
hippius compute public-ip delete VM_ID --yes   # detach it, billing stops
hippius compute vms delete VM_ID --yes
hippius billing summary                    # check nothing is left running
```

`vms start` on a VM that is already running answers `conflict`. A VM is billed from its launch until it is deleted, running or stopped. A delete releases the public IPv4 with the VM, with no detach first. It also removes the VM's backups, which are billed until they are gone.

## Where to next

<Unordered>
  <li><a href="/use/compute/sealed-customer-keys">Sealed VMs (You Hold the Key)</a>: Zero-KBS disk self-custody (<code>--sealed</code>), 24/7 customer-side auto-unlock (<code>seal agent</code>), and offline encrypted backup decryption.</li>
  <li><a href="/use/compute/sandboxes#converting-a-sandbox-to-a-vm">Confidential Sandboxes</a>: prototype in a sandbox and promote it to a full Ubuntu 24.04 VM with <code>hippius sandbox convert-to-vm &lt;sandbox_id&gt;</code>.</li>
  <li><a href="/use/compute/networking">Public IPv4 and firewall</a>: open ports, publish a web service, restrict SSH.</li>
  <li><a href="/use/compute/resize">Resize a VM</a>: change its vCPUs and memory.</li>
  <li><a href="/use/compute/vm-backups">VM backups</a>: scheduled backups and restore.</li>
  <li><a href="/use/compute/vm-failover">Failover and high availability</a>: what happens when a VM's server goes down.</li>
  <li><a href="/use/compute/billing">Billing and quotas</a>.</li>
</Unordered>
