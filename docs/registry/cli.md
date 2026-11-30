---
id: cli
title: CLI and keys
sidebar_label: CLI and keys
slug: /registry/cli
---

# CLI and keys

Hippius Hub uses the Hugging Face CLI, `hf`, which comes with `huggingface_hub`. There is no Hippius-specific client to install.

```bash
pip install -U huggingface_hub
hf version
```

---

## Point it at Hippius Hub

| Env var | Value | What it does |
| --- | --- | --- |
| `HF_ENDPOINT` | `https://hub.hippius.com` | Sends every `hf` and `huggingface_hub` call to Hippius Hub instead of huggingface.co. Set it before Python starts |
| `HF_TOKEN` | `hip_...` | Your key. Overrides the one saved by `hf auth login` |
| `HF_HOME` | e.g. `~/.cache/hippius-hf` | Where the cache and the saved token live (default `~/.cache/huggingface`). If you also use huggingface.co, give Hippius its own: a saved `hf_` token is otherwise sent to Hippius Hub and refused with 401, even for public repos, and the two hubs would share one cache keyed by repo id |
| `HF_HUB_DISABLE_IMPLICIT_TOKEN` | `1` | Sends no saved token. An alternative to a separate `HF_HOME` for anonymous reads |

Put these in your shell profile, your container's environment or your CI job's settings.

---

## Keys

Make keys at [console.hippius.com → Hub → Manage](https://console.hippius.com/dashboard/registry/manage). A key starts with `hip_`, and is shown once when you create it.

```bash
hf auth login --token hip_...      # saves it under HF_HOME
hf auth whoami                     # which account the key belongs to
```

The same key works as:

- `HF_TOKEN` for `huggingface_hub`, `transformers`, `datasets` and anything built on them;
- the password for `git clone` / `git push` over HTTPS (any username);
- the password for `docker login registry.hippius.com` (any username).

A key can be limited to some repos or a whole namespace, and to a role (read or write). Give each CI job, server or teammate a key of its own, so you can revoke one without breaking the others.

Hugging Face tokens (`hf_…`) are not accepted. For the same reason, `huggingface.js` (`@huggingface/hub`) can read public repos but cannot sign in.

---

## Common commands

| Goal | Command |
| --- | --- |
| Download a file | `hf download <repo> <file>` |
| Download a repo | `hf download <repo> [--include "*.safetensors"] [--local-dir ./dir]` |
| Upload a folder or file (large folders are split into commits; re-run to resume) | `hf upload <repo> <local-path> [<path-in-repo>]` |
| Create a repo | `hf repos create <repo> [--private]` |
| Delete a repo | `hf repos delete <repo>` |
| Tag a revision | `hf repos tag create <repo> <tag> [--revision <rev>]` |
| See the cache | `hf cache ls` |

`hf --help` and `hf <command> --help` list every option. The full reference is the [Hugging Face CLI guide](https://huggingface.co/docs/huggingface_hub/guides/cli). Everything in it applies, except commands for features Hippius Hub does not run (Spaces hardware, Inference Endpoints, Jobs).

---

## Namespaces, plans and billing

These are managed in the console, not with `hf`:

- **Namespaces:** create one, and switch it between public and private, on the [Hub console page](/use/console/hub).
- **Plans:** compare and subscribe on the same page, or at [hippius.com/hippius-hub](https://hippius.com/hippius-hub). Plans are paid from your [account balance](/use/console/billing).
- **From a terminal:** [`hipc`](/cli/usage) manages the account, billing and Hub plans.

---

## The old `hippius-hub` CLI

`hippius_hub` and its `hippius-hub` command were the client for the old registry. They are replaced by `huggingface_hub` and `hf`:

| Old | New |
| --- | --- |
| `pip install hippius_hub` | `pip install huggingface_hub` |
| `from hippius_hub import ...` | `from huggingface_hub import ...` (same names and arguments) |
| `hippius-hub login --hippius-token ...` | `hf auth login --token hip_...` |
| `hippius-hub download <repo> <file>` | `hf download <repo> <file>` |
| `hippius-hub upload <repo> <dir>` | `hf upload <repo> <dir>` |
| `hippius-hub registry provision` | Create the namespace in the console |
| `hippius-hub registry rotate-token`, robot secrets | `hip_` keys in the console |
| `hippius-hub models list` | `hf models ls`, or `HfApi().list_models(search=...)` |
| `HIPPIUS_*` env vars | `HF_*` env vars |
| Cache `~/.cache/hippius/hub` | Cache `~/.cache/huggingface/hub` |

Pushing models with `hippius-hub upload` is refused by the rebuilt Hub. Reading revisions that existed before the rebuild still works with the old client, so nothing breaks the day you switch, but move to `huggingface_hub` for anything new. See [Moving from hippius_hub](/registry#moving-from-hippius_hub).

---

## Where to next

- [**Quickstart**](/registry): pull a model in three commands.
- [**Pull**](/registry/pull): download, load in your framework, pin a commit.
- [**Push**](/registry/push): create repos, upload, mirror a Hugging Face model, push images.
