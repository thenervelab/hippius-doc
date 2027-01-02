---
id: index
title: The Hippius command line
sidebar_label: Get started
slug: /cli
description: Install hippius, the Hippius command line for coding agents and people, sign in once, and manage accounts, billing, S3, Hub, compute, sandboxes, DNS and CDN from a terminal.
---

`hippius` is the Hippius command line, for people and coding agents. It drives everything the console manages: accounts, projects and teams, billing and plans, Object Storage buckets and tokens, Hub, VMs, Confidential Sandboxes and App Engine apps, Kubernetes, PostgreSQL, GitHub Actions runners, DNS, CDN and WAF, the private network, Hermes agent instances, and support.

It doesn't move your stored files itself. Use an S3 client for objects and `hf` or `docker` for the [Hub](/registry). Drive files go through the Drive extension, `hippius-drive`, which `hippius drive install` adds (see [Drive files](#drive-files)), or the Drive apps. The exceptions are sandbox files, exported VM backups and support attachments. Source: [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli).

## Install

macOS and Linux, x86_64 and arm64. Pick one:

```bash
# PyPI: a native binary, with no Python dependencies
pip install --upgrade hippius          # or: uv tool install hippius, pipx install hippius
```

```bash
# The release installer, into ~/.local/bin, without root
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh
```

```bash
# Homebrew (macOS and Linux)
brew trust thenervelab/tap
brew install thenervelab/tap/hippius
```

Version 0.29.0 and later install the command as `hippius`; 0.28.0 and earlier named it `hipc`.

- **The installer** checks the release's SHA-256 hash, and its Sigstore signature when `cosign` 3.0 or later is installed. Set `HIPPIUS_INSTALL_REQUIRE_COSIGN=1` to refuse an install whose signature can't be checked, and `HIPPIUS_INSTALL_DIR` to install somewhere else.
- **Homebrew** 6.0.0 and later wants a third-party tap to be trusted before you use its formulas by their short names, as in `brew upgrade hippius`. An older version may answer `Unknown command: brew trust`, which is harmless.
- **pip:** on Debian and Ubuntu 23.04 or later, `pip install` outside a virtual environment stops with `externally-managed-environment`. Use `uv tool install hippius`, `pipx install hippius`, or the installer.
- **PyPI:** `hippius` 0.2.x was an older Python SDK. `--upgrade` replaces it. If `hippius --help` doesn't list `compute` and `sandbox`, the old one is still first on your `PATH`.

Check it with `hippius version`.

## Sign in

```bash
hippius auth login        # opens your browser; approve the code it shows
hippius auth status       # the account and the token in use
```

On a machine without a browser, add `--no-browser` and open the printed address elsewhere. The token is stored in `~/.hippius/config.toml`, readable only by you.

By default the token covers billing, compute, DNS, Hub, storage and reads. Two scopes are opt-in: `account` (the team, projects and account settings) and `sandbox` ([Confidential Sandboxes](/use/compute/sandboxes)). Ask for them by name:

```bash
hippius auth login --scopes billing,compute,dns,read,registry,storage,sandbox,account
```

To use a token you already have, run `hippius auth login --paste` and paste it at the hidden prompt, or `--token-file FILE` (`-` for stdin). In CI, set `HIPPIUS_TOKEN` from a secret. A token never goes on the command line. An agent that holds its own 12-word access key signs in headlessly with `hippius auth wallet --phrase-file FILE` (`--generate` writes a new key to `FILE`); the steps behind it are on [access-key sign-in](/use/wallet-login).

## First commands

```bash
hippius billing balance
hippius s3 buckets list
hippius compute vms list
hippius s3 buckets create photos --dry-run
```

- `--dry-run` shows the requests and sends nothing.
- A command that spends, deletes, revokes, rotates or cancels asks first, and needs `--yes` outside a terminal.
- A command that issues a secret needs `--secret-file` (`--credentials-dir` for a database), which writes it to a new private file, or `--reveal`, which prints it. `sandbox create` output can also hold a one-time secret, so keep it out of shared logs.
- Every `--help` ends with examples.

## Balance

Signing in and reading cost nothing. On a new wallet-only account with no payment, most creates are refused: a bucket, a VM, a sandbox or a DNS record. Activate the account with a payment of `$1` or more (`$5` minimum by card). `hippius billing top-up --method card --amount 5 --yes` prints a checkout link, and nothing is paid until a person pays there. `--method x402 --amount 1` prints a payment request: a wallet that holds USDC on Base signs it, and `--payment-signature-file` sends the signature. See [Billing](/use/console/billing) for the other methods. A VM also needs a balance that covers 24 hours: see [compute billing](/use/compute/billing).

`hippius billing free-tier` shows where the account stands. A refused create exits 1, with the code `payment_required`, or `permission` with `details.code` `active_account_required`. `details.how_to_activate` lists the amounts and payment methods.

## Drive files

`hippius` manages the Drive plan itself: `hippius drive plans` needs no token, and `hippius drive subscription` and billing work once you sign in. Drive files and keys belong to the Drive extension, `hippius-drive`, a separate program that encrypts and signs each file on your machine. Until it is installed, `hippius drive files` and `hippius drive key` send nothing and exit 2 with the error `extension_missing`, whose hint is to run `hippius drive install`:

```bash
hippius drive install     # asks first; add --yes where nobody can answer
```

- **What it does:** downloads the signed `hippius-drive` build for your machine from the [hippius-drive-sdk releases](https://github.com/thenervelab/hippius-drive-sdk/releases), checks it against the release's `SHA256SUMS` (and that file's Sigstore signature when `cosign` 3 or later is installed; `HIPPIUS_INSTALL_REQUIRE_COSIGN=1` makes the signature mandatory; an older `cosign` on your `PATH` stops the install, so upgrade it), and installs it under `~/.hippius/extensions/drive/<version>/`, with a `current` link to it. It works however you installed `hippius`, and changes nothing outside that directory.
- **Options:** `--version X.Y.Z` pins a release, `--dry-run` shows what it would download, and running it again upgrades. Under `CI` or `AI_AGENT`, or with no terminal, it needs `--yes` (otherwise `confirmation_required`, exit 2).
- **Platforms:** Linux x86_64 and arm64 with glibc 2.35 or later (Ubuntu 22.04, Debian 12 and later), and macOS on Apple silicon. Other systems get an error: there is no build for them yet.

Then give the extension a token and enroll your drives, both in your own terminal:

```bash
hippius auth login --extension drive --paste     # paste the console API token
hippius drive key import --drive Documents --owner YOUR_ACCOUNT_ADDRESS   # Documents: a folder that already exists; asks for the recovery phrase, hidden
hippius drive files list
hippius drive files upload report.pdf work/report.pdf
```

- **The token:** `--extension drive` stores it in the extension's own slot of the profile, and `hippius` hands the extension only that one.
- **The keys:** `key import` runs only at a terminal. It asks for the recovery phrase, keeps one key per drive you name, and never stores the phrase. Pass `--owner` with the account address the drives belong to: `hippius` 0.33.0 does not pass the signed-in account to the extension yet.
- **The commands:** `files list|get|search|upload|download|move|delete|create` and `key import|list|status|delete`. [Drive files for agents](/cli/agents/drive) covers the rest.

## Next

- [For agents](/cli/agents): the one page a coding agent reads first.
- [Examples](/cli/examples): common jobs as copyable snippets.
- [Finding a command](/cli/commands): `--help` at every level, and `hippius schema`.
- [MCP server](/cli/mcp): for an agent that can't run commands.
- [Command line tools and SDKs](/cli/usage): which tool to use for Drive, Object Storage, sandboxes and miners.
