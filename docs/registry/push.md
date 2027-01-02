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
export HF_TOKEN='<hub-key>'              # your Hub key, hip_<id>:<secret>
```

Set both before Python starts: `huggingface_hub` reads them when it is imported. To keep the key out of your shell history, type `read -rs HF_TOKEN && export HF_TOKEN` and paste it instead.

---

## Namespaces and keys

Every repo lives at `<namespace>/<repo>`, as on Hugging Face. Create your namespace with `hippius hub namespace create my-namespace --yes` (install the CLI with `pip install --upgrade hippius` and sign in with `hippius auth login` first) or in [console.hippius.com](https://console.hippius.com) under **Hub** (see the [Hub console page](/use/console/hub)). There is **no `$10` balance gate**: OAuth accounts at `$0` and any account after its first `$1` payment start on the Free Hub plan (**`10 GiB` private storage**; **`100 GiB` public storage** unlocks once your account passes the public exposure gate at `$5` total real payments or `$1` payment + 7 days account age; wallet/hotkey accounts at `$0` pay `$1` first).

Make a key with `mkdir -p ~/.config/hippius && hippius hub keys create --name ci --role push --secret-file ~/.config/hippius/hub.key --yes`, then load it with `export HF_TOKEN="$(cat ~/.config/hippius/hub.key)"`. Or make it under **Hub → Manage → Hub keys** in the console and copy all of it, `hip_<id>:<secret>`. A key is your token everywhere: `HF_TOKEN`, `hf auth login`, the password for `git` and for `docker login`. Hugging Face tokens (`hf_…`) are not accepted. An S3 master token also works as a full key. See [CLI and keys](/registry/cli#keys).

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

Install [`git-lfs`](https://git-lfs.com) and [`git-xet`](https://huggingface.co/docs/hub/xet/using-xet-storage#git) first. Create the repo before you clone it (`hf repos create my-namespace/my-model`).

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

The user name is `hippius` (any name works) and the `hip_` key is the password. Pass it on stdin with `--password-stdin`, never with `-p`, which leaves it in your shell history and process list. Single-platform images and multi-platform indexes (`docker buildx`) both work. A new image repo starts private: see [Public and private](#public-and-private).

Other OCI clients log in the same way. With `oras`:

```bash
printf '%s\n' "$HF_TOKEN" | oras login registry.hippius.com -u hippius --password-stdin
oras push registry.hippius.com/my-namespace/my-artifact:v1 ./model.bin
```

`crane` and `helm` work too (`helm registry login registry.hippius.com -u hippius --password-stdin`).

</TabItem>
</Tabs>

Repo names may use upper and lower case, as on Hugging Face, and are case-insensitive: `my-namespace/My-Model` and `my-namespace/my-model` are the same repo. Image names are lowercase only, as Docker requires.

:::warning Models go through the Hugging Face API, not the registry API
`registry.hippius.com` stores container images and other OCI artifacts. Any OCI registry push to a name that holds a model repo (including the retired `hippius-hub upload` CLI, retired 15 December 2026) is refused with `403 DENIED`. Files pushed with `oras push` are stored as an OCI artifact in an image repo, which `hf`, `transformers` and the web UI don't see as a model. Push models with `huggingface_hub`, `hf` or `git` as above. A repo is either a model repo or an image repo, never both.
:::

---

## Container image malware status

Every config and layer in an image repo is scanned for malware after it is pushed. The scan reports a verdict; it does not block the push or a later pull.

`GET /api/images/<namespace>/<repo>?securityStatus=true` returns each tag's `securityStatus` and the repo's `securityRepoStatus`:

```bash
curl -H "Authorization: Bearer $HF_TOKEN" \
  "https://hub.hippius.com/api/images/my-namespace/my-app?securityStatus=true"
```

A tag's overall `status` is `safe`, `unsafe` or `unscanned`. Its `avScan.status` can also be `queued` while the scan waits. An image is `safe` only when every blob it contains was read and found clean; encrypted or zstd-compressed layers, blobs over 2,000 MiB and scan failures are `unscanned`, not safe. The same answer also carries `vulnScan` and `secretScan` results, and a tag stays `unscanned` while any of its scans is queued. `securityRepoStatus.scansDone` tells whether the whole repo has finished scanning, and `filesWithIssues` names tags where malware was found.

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

Each repo is public or private, as on Hugging Face. Anyone can download a public repo without a key; a private one needs a key that reaches it. Creating or switching a repo to **public** requires passing the platform **public exposure gate** (`$5` in total real payments, OR `$1` real payment + `7 days` account age; returns `403 public_exposure_locked` before then — pass `--private` / `private=True` on `$0` OAuth or brand-new `$1` accounts). Once the public exposure gate passes, a model or dataset repo is public unless you create it private:

```bash
hf upload my-namespace/my-model ./my-model --private      # creates it private
hf repos settings my-namespace/my-model --private         # make an existing repo private
hf repos settings my-namespace/my-model --public          # make it public
```

The same in Python:

```python
from huggingface_hub import HfApi

api = HfApi()
api.create_repo("my-namespace/my-model", private=True, exist_ok=True)
api.update_repo_settings("my-namespace/my-model", private=True)
api.update_repo_settings("my-namespace/my-model", private=False)   # make it public
```

Add `--repo-type dataset` (or `repo_type="dataset"`) for a dataset.

An image repo is created by its first `docker push` and starts **private**. The Hugging Face client has no repo type for images, so make one public with the Hub API:

```bash
printf "Authorization: Bearer %s\n" "$HF_TOKEN" \
  | curl -X PUT -H @- -H "Content-Type: application/json" -d '{"private": false}' \
      "https://hub.hippius.com/api/images/my-namespace/my-app/settings"
```

### Every repo at once

This makes every repo in a namespace private, as **Make all private** on the console's **Manage** page does. `"private": false` makes them all public:

```bash
curl -X PUT "$HF_ENDPOINT/api/namespaces/my-namespace/visibility" \
  -H "Authorization: Bearer $HF_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"private": true}'
```

The answer says how many repos changed. `409` means they would not fit under the storage limit they move to, and nothing changed.

:::warning Check each new repo
The bulk change applies to the repos that exist when you run it, whether you use this call or `hippius hub namespace update`. Pass `--private` (`private=True`) each time you create a repo that must stay private, then check it: `hf models info my-namespace/my-model --expand private` (`hf datasets info` for a dataset) shows `"private": true`.
:::

### Who can change visibility

Changing visibility needs a **full** Hub key (`hippius hub keys create --name admin --role admin --secret-file ~/.config/hippius/admin.key --yes` for your namespace, or **Full Hub access** in the console). A scoped **Write** key can create a private repo, but not switch a repo between public and private. Private repos are visible only to your account, members of your organisation, and the keys you issue. Plans have separate limits for public and private storage, so making repos private counts them against the private limit. Repos imported from the old registry are what `@sha256:` references point at: once private, those references resolve only with a key.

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
                                                         # asks to confirm; --yes skips the question
```

```python
from huggingface_hub import HfApi
HfApi().delete_repo("my-namespace/my-model")             # repo_type="dataset" for a dataset
```

An image repo (one you pushed with `docker`, `oras`, `crane` or `helm`) is not a model, so the Hugging Face client answers `404 Repository Not Found` for it. Delete it through the Hub's API with `"type": "image"`. Here the key goes to `curl` on its standard input, so it does not show in your shell history or the process list:

```bash
printf 'header = "Authorization: Bearer %s"\n' "$HF_TOKEN" |
  curl -K - -X DELETE https://hub.hippius.com/api/repos/delete \
    -H 'Content-Type: application/json' \
    -d '{"type": "image", "organization": "my-namespace", "name": "my-image"}'
```

The Hub answers `200` once the repo is gone; a pull of it then fails.

A repo imported from the old registry whose revisions are referenced by `@sha256:` digest can't be deleted: the Hub answers `409`, because deleting it would break every pull by digest. [Contact us](/use/console/support) to retire it instead.

---

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `401 Unauthorized` on upload | No key, or an `hf_` token | Set `HF_TOKEN` to a `hip_` key from [Hub keys](/registry/cli#keys) |
| `401 Invalid credentials in Authorization header`, even on public repos | A huggingface.co token saved by `hf auth login` is being sent, or the `hip_` key expired or was revoked | Use a separate `HF_HOME` for Hippius, or set `HF_TOKEN` to a current `hip_` key |
| `403 Forbidden: this token may not write to …` | A scoped key without **Write** on that namespace or repo | Use a key scoped to it with **Write**, or a full key |
| `403 Forbidden: this needs the admin role …` on delete or a visibility change | A scoped key. Deleting and switching public or private need a full key | Use a full Hub key (`--role admin`) |
| `403 Forbidden: … storage quota exceeded …` | The upload doesn't fit in the plan's public or private storage | Delete something, or move to a bigger [plan](/use/console/hub#hub-plans) |
| `403 public_exposure_locked` | Creating or publishing a public repo before passing the public exposure gate | Keep the repo `--private` (`10 GiB` included), or reach `$5` total real payments (or `$1` + 7 days account age) to unlock `100 GiB` public storage |
| `403 DENIED: … the registry API takes container images, not models …` | Any OCI registry push to a model repo's name (or the retired `hippius-hub` CLI) | Push models with `huggingface_hub` or `hf` |
| `docker login` refused with a `hip_` key | The key expired or was revoked, or it was typed with `-p` and mangled by the shell | Make a new key and log in with `--password-stdin` |
| `docker login` says `Login Succeeded`, then the push is denied | The password was not a `hip_` key (an `hf_` token, or an S3 secret on its own). The registry treats such a login as anonymous | Log in again with a `hip_` key, written in full |
| Uploads go to huggingface.co | `HF_ENDPOINT` was set after `huggingface_hub` was imported | Set it in the shell or environment before Python starts |
| `docker push` loops on `500 Cannot find server.` | A Docker Desktop proxy routes the push nowhere | Docker Desktop → Settings → Resources → Proxies: disable it or bypass `registry.hippius.com`, then restart |

---

## Where to next

- [**Pull**](/registry/pull): download, load in your framework, pin a commit.
- [**Mirror from Hugging Face**](/registry/mirror): copy a huggingface.co model into your namespace and keep it in sync.
- [**CLI and keys**](/registry/cli): `hf` commands, environment variables, CI.
