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
read -rs HF_TOKEN && export HF_TOKEN     # paste your hip_ key; it isn't shown or saved in history
```

---

## Namespaces and keys

Every repo lives at `<namespace>/<repo>`, as on Hugging Face. Create your namespace in [console.hippius.com](https://console.hippius.com) under **Hub**: see the [Hub console page](/use/console/hub). The Free plan needs a balance of at least **$10** on the account before the first namespace; top up on [Billing](/use/console/billing) first.

Make a key under **Hub → Manage → Hub keys** in the console. A key is your token everywhere: `HF_TOKEN`, `hf auth login`, the password for `git` and for `docker login`. Hugging Face tokens (`hf_…`) are not accepted. If your console doesn't show **Hub keys** yet, an S3 master token works as a full key. See [CLI and keys](/registry/cli#keys).

For CI, make a key for that job alone, scoped to **Write** on the namespace or repo it pushes to, with an expiry, and store it as a secret. Revoke it under **Hub keys** when the job no longer needs it.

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

Each `upload_file` call is one git commit; `upload_folder` and `hf upload` split a very large folder into several. Files are deduplicated in chunks with Xet, so re-uploading a checkpoint that changed a little sends only what changed. `upload_folder(..., create_pr=True)` opens a pull request instead of committing to `main`.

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
printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin
docker tag my-app:latest registry.hippius.com/my-namespace/my-app:v1
docker push registry.hippius.com/my-namespace/my-app:v1
```

Any username works; the `hip_` key is the password. Pass it on stdin with `--password-stdin`, never with `-p`, which leaves it in your shell history and process list. Single-platform images and multi-platform indexes (`docker buildx`) both work, and so do other OCI clients such as `oras`, `crane` and `helm` (`helm registry login registry.hippius.com -u hippius --password-stdin`). A new image repo starts private: see [Public and private](#public-and-private).

</TabItem>
</Tabs>

Repo names may use upper and lower case, as on Hugging Face, and are case-insensitive: `my-namespace/My-Model` and `my-namespace/my-model` are the same repo. Image names are lowercase only, as Docker requires.

:::warning Models go through the Hugging Face API, not the registry API
`registry.hippius.com` stores container images and other OCI artifacts. A model pushed with `hippius-hub upload` is refused with `403 DENIED`, and so is any registry push to a name that holds a model repo. Files pushed with `oras push` are stored as an OCI artifact in an image repo, which `hf`, `transformers` and the web UI don't see as a model. Push models with `huggingface_hub`, `hf` or `git` as above. A repo is either a model repo or an image repo, never both.
:::

---

## Mirror a Hugging Face model

To keep a copy of a huggingface.co model in your own namespace, download it from huggingface.co and upload it here, with the same `hf` CLI pointed at each hub in turn. The short version:

```bash
# Download from huggingface.co, sending no token at all
HF_ENDPOINT=https://huggingface.co HF_HUB_DISABLE_IMPLICIT_TOKEN=1 \
  hf download Qwen/Qwen3-0.6B --local-dir ./Qwen3-0.6B

# Upload to your namespace on Hippius Hub, with your hip_ key in HF_TOKEN
HF_ENDPOINT=https://hub.hippius.com hf upload my-namespace/Qwen3-0.6B ./Qwen3-0.6B
```

`HF_HUB_DISABLE_IMPLICIT_TOKEN=1` keeps your `hip_` key from being sent to huggingface.co; `hf upload` skips the `.cache/huggingface` folder that `--local-dir` leaves behind. [**Mirror from Hugging Face**](/registry/mirror) walks through it step by step: keeping the two tokens apart, pinning the upstream revision, copying the git history so commit ids match, checking the copy, keeping it in sync, gated models, and the errors you may meet.

Many well-known open models are already mirrored by Hippius in the public [`archive`](/registry/pull#models-mirrored-from-hugging-face) namespace (`archive/Qwen3-0.6B`). Use those directly if you don't need your own copy.

---

## Public and private

Each repo is public or private, as on Hugging Face. A model or dataset repo is public unless you create it private:

```python
from huggingface_hub import create_repo, update_repo_settings

create_repo("my-namespace/my-model", private=True)
update_repo_settings("my-namespace/my-model", private=False)   # make it public
```

An image repo is created by its first `docker push` and starts **private**. `huggingface_hub` has no repo type for images, so make one public with the Hub API:

```bash
printf "Authorization: Bearer %s\n" "$HF_TOKEN" \
  | curl -X PUT -H @- -H "Content-Type: application/json" -d '{"private": false}' \
      "https://hub.hippius.com/api/images/my-namespace/my-app/settings"
```

Changing a repo's visibility needs a key with full access: a scoped **Write** key can create a private repo but not switch it. The switch on the console's **Manage** page makes every repo already in the namespace public or private at once; it is refused if they would not fit in the plan's storage for that side. Private repos are visible only to your account, members of your organisation, and the keys you issue. Plans have separate limits for public and private storage, so making repos private counts them against the private limit.

---

## Tags and branches

```python
from huggingface_hub import HfApi

api = HfApi()
api.create_tag("my-namespace/my-model", tag="v1")                 # tag main's current commit
api.create_branch("my-namespace/my-model", branch="experiment")
api.upload_folder(folder_path="./exp", repo_id="my-namespace/my-model", revision="experiment")
```

Pull them with `revision="v1"` or `revision="experiment"`.

---

## Discussions, pull requests and collections

Hippius Hub serves the Hugging Face API for discussions and pull requests (`create_discussion`, `create_pull_request`, `merge_pull_request`), collections, likes, webhooks and gated repos with access requests. Spaces are stored as git repos but not run, and Inference Endpoints, Jobs and other compute APIs are not served.

---

## Delete a repo

Deleting a repo removes it with every revision and tag, and cannot be undone. It needs a full key: a scoped key, **Write** included, is refused with `403`. In an organisation, the full key's account must also be an admin of it.

A model or dataset repo is deleted with the Hugging Face client:

```bash
hf repos delete my-namespace/my-model                    # add --repo-type dataset for a dataset
```

```python
from huggingface_hub import HfApi
HfApi().delete_repo("my-namespace/my-model")             # repo_type="dataset" for a dataset
```

An image repo (one you pushed with `docker`, `oras`, `crane` or `helm`) is not a model, so the Hugging Face client answers `404 Repository Not Found` for it. Delete it through the Hub's API with `"type": "image"`. Here the key goes to `curl` on its standard input, so it does not show in your shell history or the process list:

```bash
printf 'header = "Authorization: Bearer %s"\n' "$HIPPIUS_KEY" |
  curl -K - -X DELETE https://hub.hippius.com/api/repos/delete \
    -H 'Content-Type: application/json' \
    -d '{"type": "image", "organization": "my-namespace", "name": "my-image"}'
```

The Hub answers `200` once the repo is gone; a pull of it then fails.

---

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `401 Unauthorized` on upload | No key, or an `hf_` token | Set `HF_TOKEN` to a `hip_` key from [Hub keys](/registry/cli#keys) |
| `401 Invalid credentials in Authorization header`, even on public repos | A huggingface.co token saved by `hf auth login` is being sent, or the `hip_` key expired or was revoked | Use a separate `HF_HOME` for Hippius, or set `HF_TOKEN` to a current `hip_` key |
| `403 Forbidden: this token may not write to …` | A scoped key without **Write** on that namespace or repo | Use a key scoped to it with **Write**, or a full key |
| `403 Forbidden: … storage quota exceeded …` | The upload doesn't fit in the plan's public or private storage | Delete something, or move to a bigger [plan](/use/console/hub#hub-plans) |
| `403 DENIED: … the registry API takes container images, not models …` | A model pushed with `hippius-hub upload`, or any registry push to a model repo's name | Push models with `huggingface_hub` or `hf` |
| `docker login` refused with a `hip_` key | The key expired or was revoked, or it was typed with `-p` and mangled by the shell | Make a new key and log in with `--password-stdin` |
| `docker login` says `Login Succeeded`, then the push is denied | The password was not a `hip_` key (an `hf_` token, or an S3 secret on its own). The registry treats such a login as anonymous | Log in again with a `hip_` key, written in full |
| Uploads go to huggingface.co | `HF_ENDPOINT` was set after `huggingface_hub` was imported | Set it in the shell or environment before Python starts |
| `docker push` loops on `500 Cannot find server.` | A Docker Desktop proxy routes the push nowhere | Docker Desktop → Settings → Resources → Proxies: disable it or bypass `registry.hippius.com`, then restart |

---

## Where to next

- [**Pull**](/registry/pull): download, load in your framework, pin a commit.
- [**Mirror from Hugging Face**](/registry/mirror): copy a huggingface.co model into your namespace and keep it in sync.
- [**CLI and keys**](/registry/cli): `hf` commands, environment variables, CI.
