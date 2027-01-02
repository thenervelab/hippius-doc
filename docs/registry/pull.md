---
id: pull
title: Pulling models & images
sidebar_label: Pull
slug: /registry/pull
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Pulling models & images

Hippius Hub serves the Hugging Face Hub API, so you pull with the Hugging Face tools you already have. Set one environment variable first:

```bash
export HF_ENDPOINT=https://hub.hippius.com
export HF_HOME=~/.cache/hippius-hf   # if you also use huggingface.co
```

`huggingface_hub` reads these when it is imported, so set them before Python starts (in the shell, the container's environment, or the CI job), not with `os.environ` halfway through a script that has already imported `transformers`.

Public repos pull with no key, but only if no huggingface.co token is sent. A token saved by `hf auth login` for huggingface.co (`hf_…`) is sent to Hippius Hub too, and refused with `401 Invalid credentials in Authorization header`. A separate `HF_HOME` holds no such token, and also keeps the two hubs' caches apart (the cache is keyed by repo id, not by hub). For a private repo, set `HF_TOKEN` to a `hip_` key, or run `hf auth login` once and paste it. A key scoped to **Read** on the namespace or repo is enough (see [CLI and keys](/registry/cli#keys)).

---

## Pull a single file

<Tabs groupId="registry-flow">
<TabItem value="model-python" label="Python">

```python
from huggingface_hub import hf_hub_download

path = hf_hub_download(
    repo_id="archive/Qwen3-0.6B",
    filename="config.json",
)
print(path)  # $HF_HOME/hub/models--archive--Qwen3-0.6B/snapshots/<sha>/config.json
```

`revision=` takes a branch, a tag or a commit sha.

</TabItem>
<TabItem value="model-cli" label="CLI (hf)">

```bash
hf download archive/Qwen3-0.6B config.json
hf download my-namespace/my-model model.safetensors --revision v1
```

`hf` is installed with `pip install -U huggingface_hub`.

</TabItem>
<TabItem value="docker" label="Docker">

```bash
# Pull by tag
docker pull registry.hippius.com/my-namespace/my-app:v1

# Pull by digest (immutable)
docker pull registry.hippius.com/my-namespace/my-app@sha256:0c1a…
```

Public images pull without `docker login`. For a private one, log in first with any username and a `hip_` key as the password: `printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin`.

</TabItem>
</Tabs>

---

## Pull a whole repo

<Tabs groupId="registry-flow">
<TabItem value="model-python" label="Python">

```python
from huggingface_hub import snapshot_download

local_dir = snapshot_download(
    repo_id="archive/bge-small-en-v1.5",
    allow_patterns=["*.safetensors", "*.json", "*.txt"],
)
```

</TabItem>
<TabItem value="model-cli" label="CLI (hf)">

```bash
hf download archive/bge-small-en-v1.5
hf download archive/bge-small-en-v1.5 --include "*.safetensors" --include "*.json" --local-dir ./bge
```

</TabItem>
<TabItem value="git" label="git">

```bash
git clone https://hub.hippius.com/archive/bge-small-en-v1.5
```

Large files are stored with Xet. Install [`git-lfs`](https://git-lfs.com) so a clone fetches them; without it you get pointer files, even with `git-xet` installed. [`git-xet`](https://huggingface.co/docs/hub/xet/using-xet-storage#git) is an add-on to `git-lfs` that transfers files through Xet. For private repos, use your `hip_` key as the password.

</TabItem>
</Tabs>

---

## Load a model in your framework

With `HF_ENDPOINT` set, libraries built on `huggingface_hub` load from Hippius Hub with no code change.

<Tabs groupId="framework">
<TabItem value="transformers" label="transformers">

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model = AutoModelForCausalLM.from_pretrained("archive/Qwen3-0.6B")
tokenizer = AutoTokenizer.from_pretrained("archive/Qwen3-0.6B")
```

</TabItem>
<TabItem value="st" label="sentence-transformers">

```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("archive/all-MiniLM-L6-v2")
embeddings = model.encode(["Hippius Hub serves the Hugging Face API"])
```

</TabItem>
<TabItem value="llamacpp" label="llama.cpp (GGUF)">

```bash
HF_ENDPOINT=https://hub.hippius.com \
  llama-cli --hf-repo archive/Qwen3-4B-GGUF --hf-file Qwen3-4B-Q4_K_M.gguf -p "Hello"
```

</TabItem>
<TabItem value="datasets" label="datasets">

```python
from datasets import load_dataset

ds = load_dataset("my-namespace/my-dataset")
```

</TabItem>
</Tabs>

---

## Models mirrored from Hugging Face

The `archive` namespace holds well-known open models that Hippius mirrors from huggingface.co: Qwen, Gemma, Mistral, DeepSeek, Phi, BGE, E5, Whisper, CLIP and more. Each keeps its upstream name and the same commit history, so a commit sha pinned against huggingface.co resolves here too. The large files are copied as they are at upstream `main`'s latest mirrored commit; at an older commit, a large file that has changed since may answer `503` instead:

| On huggingface.co | On Hippius Hub |
| --- | --- |
| `Qwen/Qwen3-8B` | `archive/Qwen3-8B` |
| `BAAI/bge-m3` | `archive/bge-m3` |
| `openai/whisper-large-v3-turbo` | `archive/whisper-large-v3-turbo` |

Hippius refreshes the mirrors from upstream daily, at 02:00 UTC, so one can be up to a day behind huggingface.co. To check, compare the two: `hf models info archive/Qwen3-8B --expand sha` here, and `HF_ENDPOINT=https://huggingface.co HF_HUB_DISABLE_IMPLICIT_TOKEN=1 hf models info Qwen/Qwen3-8B --expand sha` there (`HF_HUB_DISABLE_IMPLICIT_TOKEN=1` keeps your `hip_` key from being sent to huggingface.co). Gated models (Llama, FLUX, and the like) are not mirrored. To copy a model into your own namespace, see [Mirror from Hugging Face](/registry/mirror).

---

## Branches, tags and commits

Repos are git repos, as on Hugging Face. `revision=` takes:

- a **branch** (`main`), which moves with every commit;
- a **tag** (`v1`), which stays where it is unless you delete it and create it again (`HfApi().delete_tag`, then `create_tag`);
- a **commit sha**, which never changes. Pin one for CI, deployments and anything you need to reproduce.

`HfApi().list_repo_refs(repo_id)` lists a repo's branches and tags (`hf repos tag list <repo>` lists the tags); `HfApi().list_repo_commits(repo_id)` lists its history.

### Pinned digests from the old registry

Repos that existed before the rebuild were imported with their history: each old tag is now a git tag, and `main` is `main`. OCI image references written as `registry.hippius.com/<namespace>/<repo>@sha256:…`, including those stored on-chain by subnets, still resolve over the OCI registry API. The legacy `hippius_hub` client was retired on **15 December 2026** and no longer works; read model revisions with `huggingface_hub` or `hf` by tag or commit instead.

---

## Download speed

`huggingface_hub` downloads large files through Xet, in parallel chunks. To tune it, use the standard `huggingface_hub` settings, such as `HF_XET_HIGH_PERFORMANCE=1` on a fast machine, and `max_workers=` on `snapshot_download`. The `HIPPIUS_*` variables belonged to the old `hippius_hub` client and are not read by `huggingface_hub`.

---

## Where to next

- [**Push**](/registry/push): create repos, upload models, push images.
- [**CLI and keys**](/registry/cli): `hf` commands and keys for CI.
