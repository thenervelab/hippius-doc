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
| `HF_HUB_DISABLE_IMPLICIT_TOKEN` | `1` | Sends no token at all, neither the saved one nor `HF_TOKEN`. For anonymous reads only: with it set, pushes fail with 401 |

Put these in your shell profile, your container's environment or your CI job's settings.

---

## Keys

Create Hub keys in the console under **Hub → Manage → Hub keys** (**Create Hub key**). Each key has a name, an expiry (7, 30 or 90 days, or never) and one of two kinds of access:

| Access | What it can do | Use it for |
| --- | --- | --- |
| **Scoped**, **Read** | Read the repos of one namespace, or one repo, private ones included. Not limited by repo type: a key on a namespace reaches all its repos | Servers and CI jobs that only download |
| **Scoped**, **Write** | Also upload, push, create repos in the namespace, and move tags and branches. Not change a repo's visibility or settings, rename it or delete it: those need a full key, and in an organisation an account that is an admin of it | CI jobs that publish, a mirror job |
| **Full Hub access** | Read, write and manage all your Hub repos, including changing their visibility or settings, renaming and deleting them | Your own machine |

From a terminal (`hippius auth login` first):

```bash
mkdir -p ~/.config/hippius     # the key file's folder must exist
hippius hub keys create --name ci --role push --expires-in 30 --secret-file ~/.config/hippius/ci.key --yes
hippius hub keys list          # ids, names and roles; never the secret
hippius hub keys rotate <key-id> --secret-file ~/.config/hippius/ci-new.key --yes
hippius hub keys delete <key-id> --yes
```

`--role read` makes a **Read** key, `push` a **Write** key, and `admin` a key with full access to your namespace (it can change visibility and delete repos). `push-delete` also makes a **Write** key; when tested, it could not delete a repo. These keys cover the whole namespace; to limit a key to one repo, create it in the console. `--secret-file` does not overwrite a file that exists. After a rotate the old secret stops working, so update every place that uses it.

A scoped key names a namespace and, optionally, one **Repository** in it. With no repository, it reaches every repo in the namespace, of every type. When you name one, set **Repo type** (model, dataset or space) if it is not a model, so the key points at the right repo.

The console shows the key once, as `hip_<id>:<secret>`, with ready-made `HF_TOKEN` and `docker login` lines. Copy all of it, colon included. **Rotate** gives the key a new secret and revokes the old one; **Revoke** disables it for good. An expired key stops working at once, a revoked one within about a minute.

:::note Your console doesn't show Hub keys yet?
Hub keys are rolling out in the console. Until you have them, an S3 master token from [**Object Storage → Master Tokens**](/use/console/s3#master-tokens) works as a full key. Your token is the access key id and the secret key joined by a colon: `<access key id>:<secret key>` (the access key id already starts with `hip_`, as in `hip_AbC123:SECRET`). A master token can do everything Object Storage can on your account too, so switch to a Hub key when you can. An S3 sub-token does not work on the Hub.
:::

The API token from console **Settings** is not a Hub key, and the Hub refuses it. It opens your whole account, so never use it in its place. Keep it off dev machines and CI. If it leaked, regenerate it under **Settings**.

Set the key in your environment, as the console shows it:

```bash
export HF_ENDPOINT=https://hub.hippius.com
export HF_TOKEN='<hub-key>'
hf auth whoami                     # which account the key belongs to
```

To keep the key out of your shell history, type `read -rs HF_TOKEN && export HF_TOKEN` and paste it instead. On your own machine you can also save it with `hf auth login` (choose "Paste an access token"); it is kept under `HF_HOME`.

The same key works as:

- `HF_TOKEN` for `huggingface_hub`, `transformers`, `datasets` and anything built on them;
- the password for `git clone` / `git push` over HTTPS (any username);
- the password for `docker login` and `oras login` to `registry.hippius.com` (user `hippius`, though any name works), passed with `--password-stdin`:

```bash
printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin
printf '%s\n' "$HF_TOKEN" | oras login registry.hippius.com -u hippius --password-stdin
```

Give each machine or CI job its own key, scoped to what it needs, so you can revoke one without breaking the others.

Legacy robot logins from the old registry (`robot$<namespace>+<name>`) were retired on **15 December 2026** and no longer work for `docker login`, `hf`, `huggingface_hub`, or git. Use `hip_` Hub keys instead (`hippius hub keys create` or Console → **Hub → Manage → Hub keys**).

Hugging Face tokens (`hf_…`) are not accepted. For the same reason, `huggingface.js` (`@huggingface/hub`) can read public repos but cannot sign in.

---

## Common commands

| Goal | Command |
| --- | --- |
| Download a file | `hf download <repo> <file>` |
| Download a repo | `hf download <repo> [--include "*.safetensors"] [--local-dir ./dir]` |
| Upload a folder or file (large folders are split into commits; re-run to resume) | `hf upload <repo> <local-path> [<path-in-repo>]` |
| Create a repo | `hf repos create <repo> [--private]` |
| Make a repo private or public (full key) | `hf repos settings <repo> --private` / `--public` |
| Delete a repo (full key) | `hf repos delete <repo>` (`--yes` skips the confirmation) |
| Tag a revision | `hf repos tag create <repo> <tag> [--revision <rev>]` |
| See the cache | `hf cache ls` |

`hf --help` and `hf <command> --help` list every option. The full reference is the [Hugging Face CLI guide](https://huggingface.co/docs/huggingface_hub/guides/cli). Everything in it applies, except commands for features Hippius Hub does not run (Spaces hardware, Inference Endpoints, Jobs).

---

## Namespaces, plans and billing

These are managed via [`hippius`](/cli/usage) (`pip install --upgrade hippius`) or in the console, not with `hf`:

- **Namespaces:** create one (`hippius hub namespace create <name> --yes`, `$0` balance requirement on OAuth or `$1+` accounts) and make all its existing repos public or private at once (`hippius hub namespace update --visibility private --yes`; [pass `--private` on each new repo and check it](/registry/push#every-repo-at-once)), or use the [Hub console page](/use/console/hub).
- **Plans:** Free includes **`10 GiB` private** (plus **`100 GiB` public** once the public exposure gate passes at `$5` paid or `$1` + 7d age); paid plans (**Builder** `75/200 GiB` `$5/mo`, also included in **Hippius Pro `$10/mo`**; **Pro** `250/500 GiB` `$19/mo`; **Team** `2/5 TiB` `$99/mo`) are paid from your [account balance](/use/console/billing) (`hippius hub subscription subscribe --plan Builder --yes`).
- **From a terminal or MCP agent:** [`hippius hub`](/cli/usage) and [`hippius mcp`](/cli/mcp) manage namespaces, scoped `hip_` keys, plans, and usage.

---

## The retired `hippius-hub` CLI

`hippius_hub` and its `hippius-hub` command were the client for the old OCI registry. They were **retired on 15 December 2026** (`0.8.0` was the final release) and no longer work. Use stock `huggingface_hub` and `hf` (plus `hippius hub` for control-plane management):

| Retired (`<= 15 Dec 2026`) | Current |
| --- | --- |
| `pip install hippius_hub` | `pip install -U huggingface_hub` |
| `from hippius_hub import ...` | `from huggingface_hub import ...` (same names and arguments) |
| `hippius-hub login --hippius-token ...` | `HF_TOKEN` set to a `hip_` Hub key, or `hf auth login` |
| `hippius-hub download <repo> <file>` | `hf download <repo> <file>` |
| `hippius-hub upload <repo> <dir>` | `hf upload <repo> <dir>` |
| `hippius-hub registry provision` | `hippius hub namespace create <name> --yes`, or create the namespace in the console |
| `hippius-hub registry rotate-token`, `registry keys`, robot secrets | `hippius hub keys create` / `rotate` / `delete`, or Hub keys in the console |
| `hippius-hub models list` | `hf models ls`, `hippius hub models list`, or `HfApi().list_models(search=...)` |
| `HIPPIUS_*` env vars | `HF_*` env vars |
| Cache `~/.cache/hippius/hub` | Cache `$HF_HOME/hub` (`~/.cache/huggingface/hub` by default) |

See [Moving from hippius_hub](/registry#moving-from-hippius_hub) for migration notes. If you previously ran `hippius-hub login --hippius-token`, delete any stale `~/.cache/hippius/hub/api_token` file left on disk.

---

## Where to next

- [**Quickstart**](/registry): pull a model in three commands.
- [**Pull**](/registry/pull): download, load in your framework, pin a commit.
- [**Push**](/registry/push): create repos, upload, push images.
- [**Mirror from Hugging Face**](/registry/mirror): copy a huggingface.co model into your namespace and keep it in sync.
