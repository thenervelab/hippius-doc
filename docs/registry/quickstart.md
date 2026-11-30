---
id: quickstart
title: Hippius Hub Quickstart
sidebar_label: Quickstart
slug: /registry
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Hippius Hub

**A Hugging Face–compatible model hub, on Hippius storage.** Hippius Hub serves the Hugging Face Hub API at [`hub.hippius.com`](https://hub.hippius.com). Point the tools you already use at it with one environment variable: `hf`, `huggingface_hub`, `transformers`, `sentence-transformers`, `datasets`, `llama.cpp` and plain `git` work unchanged. It also stores container images for `docker push` and `docker pull`.

:::info Rebuilt on the Hugging Face API
Hippius Hub used to run on an OCI registry with its own client, `hippius_hub`. It now serves the Hugging Face API itself, so you use the stock `huggingface_hub` instead. Your repos, their names and their tags came across. If you still use `hippius_hub` or `hippius-hub upload`, see [Moving from hippius_hub](#moving-from-hippius_hub).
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
| Keys | console.hippius.com → [Object Storage → Master Tokens](/use/console/s3#master-tokens) |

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

To push, make a key in the console ([Object Storage → Master Tokens](/use/console/s3#master-tokens)) and use it as your token:

```bash
export HF_TOKEN=hip_...            # or: hf auth login --token hip_... (saved under HF_HOME)
hf upload my-namespace/my-model ./my-model
```

To use huggingface.co and Hippius Hub in the same program, leave `HF_ENDPOINT` unset and pass the endpoint per call: `hf_hub_download(..., endpoint="https://hub.hippius.com", token="hip_...")`, or `HfApi(endpoint="https://hub.hippius.com", token="hip_...")`. `transformers` and other libraries follow `HF_ENDPOINT` only.

</TabItem>
<TabItem value="docker" label="Containers (Docker)">

```bash
# 1. Log in with any username and a hip_ key as the password
docker login registry.hippius.com -u me -p hip_...

# 2. Tag and push an image into your namespace
docker tag my-app:latest registry.hippius.com/my-namespace/my-app:v1
docker push registry.hippius.com/my-namespace/my-app:v1
```

Pulling a public image needs no login:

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

Pulling public repos needs nothing. Pushing needs two things, both from [console.hippius.com](https://console.hippius.com):

1. **A namespace.** Your space on the Hub, and the first half of every repo id (`my-namespace/my-model`). Create it on the **Hub** page. See the [Hub console page](/use/console/hub).
2. **A `hip_` key.** For now, this is an S3 master token: create one under [**Object Storage → Master Tokens**](/use/console/s3#master-tokens). The token is `hip_<access key id>:<secret key>`. It is your token for `hf`, `huggingface_hub`, `git` and `docker login`. Keep it on the machine that needs it, and revoke or rotate it there when you are done. See [CLI and keys](/registry/cli#keys).

:::info A $10 balance before the first namespace
The Free plan can create a namespace only when the account holds a balance of at least **$10**. A zero balance is refused. Top up on [Billing](/use/console/billing) first. The plan itself stays free.
:::

Only `hip_` keys are accepted. Hugging Face tokens (`hf_…`) are not, and neither are old registry robot passwords for namespaces that have moved to the new Hub.

---

## Moving from hippius_hub

Three changes:

1. `pip install huggingface_hub` and import from `huggingface_hub` instead of `hippius_hub`. The functions have the same names and arguments.
2. Set `HF_ENDPOINT=https://hub.hippius.com`.
3. Use a `hip_` key as the token (`HF_TOKEN`, or `hf auth login`).

The `hippius-hub` CLI becomes `hf`: `hf download`, `hf upload`, `hf auth login`. Repo ids stay the same, `main` stays `main`, and the old tags became git tags, so `revision="v1"` keeps working. The cache moves to `~/.cache/huggingface/hub`, so the first download after the switch fetches again.

Pushing a model with `hippius-hub upload`, `oras` or `docker` is refused with `403 DENIED` and a message pointing here. Reading revisions that were imported from the old registry with `hippius_hub` still works, including by `@sha256:` digest. See [Pull](/registry/pull#pinned-digests-from-the-old-registry).

---

## Where to next

- [**Pull**](/registry/pull): download a file or a whole repo, load it in `transformers`, pull an image.
- [**Push**](/registry/push): create repos, upload models, mirror a Hugging Face model, push images.
- [**CLI and keys**](/registry/cli): `hf` commands, environment variables, keys for CI.
