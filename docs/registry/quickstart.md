---
id: quickstart
title: Hippius Hub Quickstart
sidebar_label: Quickstart
slug: /registry
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Hippius Hub

**A Hugging Face–compatible model hub, on Hippius storage.** Hippius Hub serves the Hugging Face Hub API at [`hub.hippius.com`](https://hub.hippius.com). Point the tools you already use at it with one environment variable: `hf`, `huggingface_hub`, `transformers`, `sentence-transformers`, `datasets` and `llama.cpp` work unchanged, and plain `git` clones from `https://hub.hippius.com/<namespace>/<repo>`. It also stores container images for `docker push` and `docker pull`.

:::info Rebuilt on the Hugging Face API
Hippius Hub used to run on an OCI registry with its own client, `hippius_hub`. It now serves the Hugging Face API natively, so you use the stock `huggingface_hub` and its `hf` CLI instead. Your repos, their names and their tags came across. The legacy `hippius_hub` package and `hippius-hub` CLI were **retired on 15 December 2026** and no longer work. If you are migrating an older script, see [Moving from hippius_hub](#moving-from-hippius_hub).
:::

It has two faces:

| Face | What it is | Who uses it |
| --- | --- | --- |
| **Model hub** | The Hugging Face Hub API: models, datasets, git history, branches and tags, discussions and pull requests, collections. Set `HF_ENDPOINT=https://hub.hippius.com` and use `hf` or `huggingface_hub`. | ML engineers, and anything built on [`huggingface_hub`](https://huggingface.co/docs/huggingface_hub/index) |
| **Container registry** | A standard OCI registry for Docker and OCI images at `registry.hippius.com`. | Anyone running `docker push` / `docker pull` |

Both use the same account and the same `hip_` keys.

---

## Endpoints

| Purpose | Address |
| --- | --- |
| Hugging Face API (`HF_ENDPOINT`), web UI, git | [`https://hub.hippius.com`](https://hub.hippius.com) |
| Container images (`docker login`, `push`, `pull`) | `registry.hippius.com` |
| Keys | console.hippius.com → **Hub → Manage → Hub keys** (see [CLI and keys](/registry/cli#keys)) |

---

## Five-minute path

<Tabs groupId="registry-flow">
<TabItem value="models" label="Models (Python)">

```bash
# 1. Install the stock Hugging Face client
pip install -U huggingface_hub

# 2. Point it at Hippius Hub. huggingface_hub reads these when it is imported,
#    so set them before Python starts.
export HF_ENDPOINT=https://hub.hippius.com
export HF_HOME=~/.cache/hippius-hf   # keeps your huggingface.co token and cache apart

# 3. Pull a public model: no key needed
hf download archive/Qwen3-0.6B
```

:::warning Already logged in to huggingface.co?
`huggingface_hub` sends your saved huggingface.co token (`hf_…`) with every request, including to Hippius Hub. Hippius Hub doesn't accept `hf_` tokens and answers `401 Invalid credentials in Authorization header`, even for public repos. A separate `HF_HOME`, as above, avoids that: it holds no token, and keeps a cache of its own. Alternatives: set `HF_TOKEN=hip_...` (it takes precedence over the saved token), or set `HF_HUB_DISABLE_IMPLICIT_TOKEN=1` for anonymous reads.
:::

Loading works the same way, with no other change to your code:

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model = AutoModelForCausalLM.from_pretrained("archive/Qwen3-0.6B")
tokenizer = AutoTokenizer.from_pretrained("archive/Qwen3-0.6B")
```

To push, make a Hub key in the console ([see below](#before-you-push-a-namespace-and-a-key)), set it as `HF_TOKEN`, and upload:

```bash
export HF_TOKEN='<hub-key>'        # your Hub key, hip_<id>:<secret>
hf upload my-namespace/my-model ./my-model
```

`hf upload` creates the repo if it doesn't exist yet; add `--private` to keep it private. In CI, set `HF_TOKEN` from the job's secrets.

To use huggingface.co and Hippius Hub in the same program, leave `HF_ENDPOINT` unset and pass the endpoint per call: `hf_hub_download(..., endpoint="https://hub.hippius.com", token="hip_...")`, or `HfApi(endpoint="https://hub.hippius.com", token="hip_...")`. `transformers` and other libraries follow `HF_ENDPOINT` only. Calls to huggingface.co then send whatever `HF_TOKEN` or saved token you have, so if that is your `hip_` key, pass `token=False` (or an `hf_` token) on those calls.

</TabItem>
<TabItem value="docker" label="Containers (Docker)">

```bash
# 1. Log in as hippius, with your Hub key as the password, passed on stdin
export HF_TOKEN='<hub-key>'
printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin

# 2. Tag and push an image into your namespace
docker tag my-app:latest registry.hippius.com/my-namespace/my-app:v1
docker push registry.hippius.com/my-namespace/my-app:v1
```

`oras` logs in the same way (`oras login registry.hippius.com -u hippius --password-stdin`). A new image repo starts **private**: pulling it needs a login too. To make it public, see [Public and private](/registry/push#public-and-private). Pulling a public image needs no login:

```bash
docker pull registry.hippius.com/my-namespace/my-app:v1
```

</TabItem>
</Tabs>

:::tip The `archive` namespace
[`hub.hippius.com/archive`](https://hub.hippius.com/archive) holds well-known open models mirrored from huggingface.co by Hippius (Qwen, Gemma, Mistral, DeepSeek, BGE, Whisper and more), under their upstream names and at the same commits. `Qwen/Qwen3-8B` on huggingface.co is `archive/Qwen3-8B` here.
:::

---

## Before you push: a namespace and a key

Pulling public repos needs nothing. Pushing needs two things — created either from the terminal with `hippius` (`pip install --upgrade hippius`, then `hippius auth login` once) or in [console.hippius.com](https://console.hippius.com):

1. **A namespace.** Your space on the Hub, and the first half of every repo id (`my-namespace/my-model`). Create it with `hippius hub namespace create my-namespace --yes` or on the console **Hub** page (see the [Hub console page](/use/console/hub)). Choose the name with care: your account keeps it, and there is no command to delete or rename it.
2. **A Hub key.** Create one from the terminal:

   ```bash
   mkdir -p ~/.config/hippius    # the key file's folder must exist
   hippius hub keys create --name ci --role push --secret-file ~/.config/hippius/hub.key --yes
   export HF_TOKEN="$(cat ~/.config/hippius/hub.key)"
   ```

   Or create it under **Hub → Manage → Hub keys**: full access, or scoped to read or write on a namespace or one repo, with an expiry. The secret is shown once, as `hip_<id>:<secret>`. It is your token for `hf`, `huggingface_hub`, `git`, `docker login` and `oras login`. Deleting a repo and making it public or private need a full key (`--role admin` on the command line; `push` makes a Write key). An S3 master token from [**Object Storage → Master Tokens**](/use/console/s3#master-tokens) also works as a full key, written `<access key id>:<secret key>` (the access key id already starts with `hip_`, as in `hip_AbC123:SECRET`). See [CLI and keys](/registry/cli#keys).

:::info Free Hub plan: 10 GiB private ($0 balance gate) & 100 GiB public
- **No `$10` balance gate:** accounts signed in with Google, GitHub, or Apple at `$0` — and any wallet/hotkey or browser account after its first `$1` payment (`x402` USDC on Base, SN75 Gamma, TAO, hAlpha, or `$5+` card) — can create a Hub namespace immediately with **`10 GiB` of free private storage** (`$0 / month`). Wallet/hotkey accounts at `$0` unlock namespace creation with their first `$1` payment (`403 active_account_required` returns `how_to_activate`).
- **Public storage (`100 GiB` free):** public repositories unlock once your account passes the **public exposure gate** (`$5` in total real payments, OR `$1` real payment + `7 days` account age; `403 public_exposure_locked` before then; Bittensor subnet teams publishing open models can also apply for public Hub access).
- **Need more space?** **Builder** (`75 GiB` private / `200 GiB` public) is `$5 / month` standalone or included in **Hippius Pro (`$10 / month` all-inclusive)**. See [Hub plans](/use/console/hub#hub-plans).
:::

Only `hip_` keys are accepted by `hf`, `huggingface_hub` and git. Hugging Face tokens (`hf_…`) are not. Legacy robot logins from the old registry (`robot$<namespace>+<name>`) were retired on **15 December 2026** and no longer work: use Hub keys instead.

---

## Moving from hippius_hub

`hippius_hub` and the `hippius-hub` CLI were retired on **15 December 2026** (`0.8.0` was the final release) and no longer work. Updating an older script takes three changes:

1. `pip install -U huggingface_hub` and import from `huggingface_hub` instead of `hippius_hub`. The functions have the same names and arguments.
2. Set `HF_ENDPOINT=https://hub.hippius.com`.
3. Use a `hip_` Hub key as the token (`HF_TOKEN`, or `hf auth login`).

The retired `hippius-hub` CLI maps directly to `hf`: `hf download`, `hf upload`, `hf auth login`. Repo ids stay the same, `main` stays `main`, and the old tags became git tags, so `revision="v1"` keeps working. The cache lives at `$HF_HOME/hub` (`~/.cache/huggingface/hub` by default), so the first download after switching fetches once into the new cache. See [Pull](/registry/pull#pinned-digests-from-the-old-registry) for reading older `@sha256:` revisions.

---

## Where to next

- [**Pull**](/registry/pull): download a file or a whole repo, load it in `transformers`, pull an image.
- [**Push**](/registry/push): create repos, upload models, push images, make repos public or private, delete them.
- [**Mirror from Hugging Face**](/registry/mirror): copy a huggingface.co model into your namespace, check it, keep it in sync.
- [**CLI and keys**](/registry/cli): `hf` commands, environment variables, keys for CI.
