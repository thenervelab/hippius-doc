---
id: push
title: Pushing models & images
sidebar_label: Push
slug: /registry/push
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Pushing models & images

You push models with the stock Hugging Face client, `huggingface_hub` and its `hf` CLI, and container images with `docker`. Both need a namespace and a `hip_` key.

```bash
pip install -U huggingface_hub
export HF_ENDPOINT=https://hub.hippius.com
export HF_TOKEN=hip_...
```

---

## Namespaces and keys

Every repo lives at `<namespace>/<repo>`, as on Hugging Face. Create your namespace in [console.hippius.com](https://console.hippius.com) under **Hub**: see the [Hub console page](/use/console/hub). The Free plan needs a balance of at least **$10** on the account before the first namespace; top up on [Billing](/use/console/billing) first.

For now, a key is an S3 master token from [**Object Storage → Master Tokens**](/use/console/s3#master-tokens), written `hip_<access key id>:<secret key>`. A key is your token everywhere: `HF_TOKEN`, `hf auth login --token`, the password for `git` and for `docker login`. Hugging Face tokens (`hf_…`) are not accepted. See [CLI and keys](/registry/cli#keys).

For CI, make a master token for that job alone and store it as a secret. Revoke it under **Master Tokens** when the job no longer needs it. Keys limited to the Hub, with read or write on a namespace or some repos, are coming.

---

## Create a repo and upload

<Tabs groupId="registry-flow">
<TabItem value="model-python" label="Python">

```python
from huggingface_hub import create_repo, upload_folder, upload_file

create_repo("my-namespace/my-model", exist_ok=True)

upload_folder(
    folder_path="./outputs/checkpoint-1000",
    repo_id="my-namespace/my-model",
    allow_patterns=["*.safetensors", "*.json"],
    commit_message="Checkpoint 1000",
)

upload_file(
    path_or_fileobj="./README.md",
    path_in_repo="README.md",
    repo_id="my-namespace/my-model",
)
```

Each upload is one git commit. Files are deduplicated in chunks with Xet, so re-uploading a checkpoint that changed a little sends only what changed. `upload_folder(..., create_pr=True)` opens a pull request instead of committing to `main`.

</TabItem>
<TabItem value="model-cli" label="CLI (hf)">

```bash
# Upload a folder to the root of the repo (creates the repo if it does not exist)
hf upload my-namespace/my-model ./my-model

# One file, to a path in the repo
hf upload my-namespace/my-model ./README.md README.md
```

A folder with many files is split into several commits. If the upload is interrupted, run the same command again to resume it.

</TabItem>
<TabItem value="git" label="git">

```bash
git clone https://hub.hippius.com/my-namespace/my-model
cd my-model
git xet install                 # large files go to Xet storage
cp ~/weights/model.safetensors .
git add . && git commit -m "Add weights"
git push                        # username: anything, password: your hip_ key
```

</TabItem>
<TabItem value="docker" label="Docker">

```bash
docker login registry.hippius.com -u me -p hip_...
docker tag my-app:latest registry.hippius.com/my-namespace/my-app:v1
docker push registry.hippius.com/my-namespace/my-app:v1
```

Single-platform images and multi-platform indexes (`docker buildx`) both work.

</TabItem>
</Tabs>

Repo names may use upper and lower case, as on Hugging Face, and are case-insensitive: `my-namespace/My-Model` and `my-namespace/my-model` are the same repo.

:::warning Models go through the Hugging Face API, not the registry API
`registry.hippius.com` takes container images only. Pushing a model with `hippius-hub upload`, `oras push` or `docker push` is refused with `403 DENIED`. Use `huggingface_hub`, `hf` or `git` as above. A repo is either a model repo or an image repo, never both.
:::

---

## Mirror a Hugging Face model

To put a copy of a Hugging Face model in your own namespace, download it from huggingface.co and upload it to Hippius Hub. The two steps use the same `hf` CLI with a different endpoint:

```bash
# 1. Download from huggingface.co
HF_ENDPOINT=https://huggingface.co hf download Qwen/Qwen2.5-7B-Instruct --local-dir ./qwen-7b

# 2. Upload to your namespace on Hippius Hub
HF_ENDPOINT=https://hub.hippius.com HF_TOKEN=hip_... \
  hf upload my-namespace/qwen-7b ./qwen-7b

# 3. Check it landed
HF_ENDPOINT=https://hub.hippius.com hf download my-namespace/qwen-7b config.json
```

`hf download --local-dir` leaves a `.cache/huggingface` folder of its own metadata in `./qwen-7b`. `hf upload` skips it.

Load the copy by its new repo id, with `HF_ENDPOINT` set:

```python
from transformers import AutoModelForCausalLM

model = AutoModelForCausalLM.from_pretrained("my-namespace/qwen-7b")
```

Notes:

- **Check first if it is already here.** Many well-known open models are already mirrored by Hippius in the public [`archive`](/registry/pull#models-mirrored-from-hugging-face) namespace, under their upstream names (`archive/Qwen2.5-7B-Instruct`). Use those directly if you don't need your own copy.
- **Licences and gates still apply.** You are publishing a copy under your namespace. Respect the model's licence, and don't re-publish a gated model publicly: that removes the gate its authors set.
- **History.** This copies the files at one revision as a new commit, not huggingface.co's git history, so commit shas differ from upstream. Pin your own copy's sha.
- **Private copies.** Create the repo private first: `hf repos create my-namespace/qwen-7b --private`, then upload.

---

## Public and private

Each repo is public or private, as on Hugging Face:

```python
from huggingface_hub import create_repo, update_repo_settings

create_repo("my-namespace/my-model", private=True)
update_repo_settings("my-namespace/my-model", private=False)   # make it public
```

The console's **Manage** page switches a whole namespace at once. Private repos are visible only to your account and the keys you issue. Plans have separate limits for public and private storage, so making repos private counts them against the private limit.

---

## Tags and branches

```python
from huggingface_hub import HfApi

api = HfApi()
api.create_tag("my-namespace/my-model", tag="v1")                 # tag main's current commit
api.create_branch("my-namespace/my-model", branch="experiment")
upload_folder(folder_path="./exp", repo_id="my-namespace/my-model", revision="experiment")
```

Pull them with `revision="v1"` or `revision="experiment"`.

---

## Discussions, pull requests and collections

Hippius Hub serves the Hugging Face API for discussions and pull requests (`create_discussion`, `create_pull_request`, `merge_pull_request`), collections, likes, webhooks and gated repos with access requests. Spaces are stored as git repos but not run, and Inference Endpoints, Jobs and other compute APIs are not served.

---

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `401 Unauthorized` on upload | No key, or an `hf_` token | `export HF_TOKEN=hip_<id>:<secret>`, a [master token](/use/console/s3#master-tokens) |
| `401 Invalid credentials in Authorization header`, even on public repos | A huggingface.co token saved by `hf auth login` is being sent | Use a separate `HF_HOME` for Hippius, or set `HF_TOKEN=hip_...` |
| `403 DENIED: the registry API takes container images, not models` | A model pushed with `hippius-hub upload`, `oras` or `docker` | Push with `huggingface_hub` or `hf` |
| Uploads go to huggingface.co | `HF_ENDPOINT` was set after `huggingface_hub` was imported | Set it in the shell or environment before Python starts |
| `docker push` loops on `500 Cannot find server.` | A Docker Desktop proxy routes the push nowhere | Docker Desktop → Settings → Resources → Proxies: disable it or bypass `registry.hippius.com`, then restart |

---

## Where to next

- [**Pull**](/registry/pull): download, load in your framework, pin a commit.
- [**CLI and keys**](/registry/cli): `hf` commands, environment variables, CI.
