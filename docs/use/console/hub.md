---
id: hub
title: Hub
sidebar_label: Hub
slug: /use/console/hub
description: Store your container images and AI models on Hippius. Create your namespace, upload your first model or image, make Hub keys, control who can download, and choose a Hub plan.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## What Hub is for

Hub is where you keep your container images and AI models on Hippius. If you've used a container registry or the Hugging Face Hub, it works the same way: you push an image or a model from your machine, and pull it wherever you need it, whether that's a server, a CI pipeline or a teammate's laptop.

You push and pull from your terminal. The console is where you set Hub up, make the keys your machines log in with, see what you've stored, decide who can download it, and manage your plan. Find it under <BgStyledIconWithText text="Hub" icon="Box" /> in the sidebar.

:::info Hub used to be called Container Registry
Hub now serves the Hugging Face API at [`hub.hippius.com`](https://hub.hippius.com) for models and datasets, and the container registry at `registry.hippius.com` for images. The legacy `hippius-hub` CLI was **retired on 15 December 2026** and replaced by the stock Hugging Face tools (`huggingface_hub` / `hf`) plus `hippius hub` for namespace and key management. See [Moving from hippius_hub](/registry#moving-from-hippius_hub).
:::

## Create your namespace

Before you can push anything, you need a **namespace**. It's your own space on Hub, and its name becomes the first part of every image you push:

```
registry.hippius.com/<your-namespace>/my-app:v1
```

The first time you open Hub, the console asks you to choose one. Type a name, and as you type it tells you whether the name is free. Then click <BgStyledText>Create namespace</BgStyledText>. We set it up, which usually takes a few seconds.

{/* The screenshot below shows the setup steps before the Hugging Face client replaced hippius-hub (step 3). Replace it with a current capture. */}

<Screenshot src="/img/console/hub/setup.png" alt="Setting up a Hub namespace" dark raw />

A name can use lowercase letters, numbers and dashes, up to 63 characters, and can't start or end with a dash. Names are unique across Hippius, so someone else may already have the one you want.

:::warning Choose a name you're happy to keep
You can't rename or delete a namespace from the console, and it appears in every image path you push.
:::

Every account starts on the **Free Hub plan** (`10 GiB` private storage, plus `100 GiB` public storage once your account passes the public exposure gate), so you do not subscribe before creating your first namespace. There is **no `$10` balance gate**: accounts signed in with Google, GitHub, or Apple at `$0` — and any wallet/hotkey or browser account after its first `$1` payment (`x402` USDC on Base, [gamma](/use/pay-with-gamma), TAO, hAlpha, or `$5+` card) — can create a namespace right away in the console or via `hippius hub namespace create <your-namespace> --yes`. Wallet/hotkey accounts at `$0` unlock namespace creation with their first `$1` payment.

If you previously created a namespace with the retired `hippius-hub` CLI and the console says the name is taken, submit it anyway. The console recognises that it's yours and picks it up.

## Upload your first model or image

Once your namespace exists, the console shows these steps with your namespace already filled in: on the Hub page while it's still empty, and under <BgStyledText>Manage</BgStyledText> in **Use the Hippius Hub from your machine**. Here is the same thing, step by step.

**1. Create a Hub key.** Under <BgStyledText>Manage</BgStyledText>, in [Hub keys](#hub-keys), create a key and copy the token. It looks like `hip_<id>:<secret>`, and you need all of it, colon included.

**2. Point the Hugging Face tools at Hub.** Models and datasets go through the stock Hugging Face client. Two environment variables send it to Hub with your key:

```bash
pip install -U huggingface_hub
export HF_ENDPOINT=https://hub.hippius.com
# Paste your Hub key (hip_<id>:<secret>) and press Enter: read -rs keeps it out of your shell history
read -rs HF_TOKEN && export HF_TOKEN
```

**3. Upload a folder.** This creates the repository if it doesn't exist yet. Add `--private` to keep it private.

```bash
hf upload <your-namespace>/my-model ./my-model
```

Download it anywhere with `hf download <your-namespace>/my-model`. The same in Python, with `HF_ENDPOINT` and `HF_TOKEN` set before `huggingface_hub` is imported:

```python
from huggingface_hub import HfApi, snapshot_download

api = HfApi()
api.create_repo("<your-namespace>/my-model", exist_ok=True)
api.upload_folder(repo_id="<your-namespace>/my-model", folder_path="./my-model")
snapshot_download("<your-namespace>/my-model")
```

**4. Push a container image.** Log Docker in as `hippius`, with the Hub key as the password. Passing it on stdin keeps it out of the command line:

```bash
printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin
docker tag my-app:v1 registry.hippius.com/<your-namespace>/my-app:v1
docker push registry.hippius.com/<your-namespace>/my-app:v1
```

Other OCI files go up with `oras`, using the same key and user name:

```bash
printf '%s\n' "$HF_TOKEN" | oras login registry.hippius.com -u hippius --password-stdin
oras push registry.hippius.com/<your-namespace>/my-artifact:v1 ./model.bin
```

The [Hub Quickstart](/registry), [Push](/registry/push) and [Pull](/registry/pull) guides go through every option in more detail. To copy a model from huggingface.co, see [Mirror from Hugging Face](/registry/mirror).

## See what you've pushed

Everything in your namespace shows up on the Hub page. Repositories appear on their own the first time you upload or push to them, so there's nothing to create in the console first. The table shows each repository's type (model, dataset or image), whether it's public or private, its size, how many revisions it has, its downloads and when it last changed. Above it, two cards show how much of your private and your public storage you've used.

Open a repository to read its README and see its files, its branches and tags, and its history. Open a revision for the files and the branches and tags at that point.

{/* The screenshot below shows the older Hub page (Artifacts and Pulls columns, one quota card). Replace it with a capture of the current Hub page. */}

<Screenshot src="/img/console/hub/overview.png" alt="The Hub page in the Hippius Console" dark raw />

The console doesn't delete repositories. Delete one from your terminal with a full Hub key, as in [Delete a repo](/registry/push#delete-a-repo):

```bash
hf repos delete <your-namespace>/my-model
```

:::danger Deleting is permanent
We can't restore a deleted repository, and anything that pulls it will start failing.
:::

:::note Why the sizes look slightly different
Hub counts storage in binary units (GiB), the same way Docker does. A plan sold as 100 GB appears as 100 GiB here. It's the same amount of space.
:::

## Public or private

Each repository is public or private on its own.

<Unordered>
  <li><strong>Public</strong> means anyone can download it, without a key. A model or dataset repo is public unless you create it private.</li>
  <li><strong>Private</strong> means only your account, and keys you created that reach it, can download it. An image repo starts private when your first <code>docker push</code> creates it.</li>
</Unordered>

To change one repository, use the Hugging Face client with a full Hub key:

```bash
hf repos settings <your-namespace>/my-model --private
hf repos settings <your-namespace>/my-model --public
```

To change every repository at once, use <BgStyledText>Make all private</BgStyledText> or <BgStyledText>Make all public</BgStyledText> under <BgStyledText>Manage</BgStyledText>. The console asks you to confirm, then tells you how many repositories changed. Pushing always needs a key, whichever you choose. [Public and private](/registry/push#public-and-private) shows the same for image repos and from a script.

{/* The screenshot below shows the older Manage Hub page (an Access level switch and Docker credentials, no Hub keys). Replace it with a capture of the current Manage page. */}

<Screenshot src="/img/console/hub/manage.png" alt="Manage Hub" dark raw />

:::info Switching changes how much you can store
Each Hub plan has one storage allowance for private repositories and a larger one for public ones. When you switch, the repositories move to the other allowance, and the whole change is refused if they would not fit. If you're close to full, check both figures on your plan before making everything private.
:::

:::warning Private stops pulls by digest without a key
Repositories imported from the old container registry are what `@sha256:` references point at, including those stored on-chain. Once they're private, those references only resolve with a key.
:::

## Hub keys

A Hub key is how your machines, scripts and CI log in to Hub: it is the `HF_TOKEN` for the Hugging Face tools, the password for git, and the password for `docker login` and `oras login`. Find them under <BgStyledText>Manage</BgStyledText>, in the **Hub keys** section.

Click <BgStyledText>Create Hub key</BgStyledText>, give the key a name (`laptop-dev`, `ci-release`), then choose:

<Unordered>
  <li><strong>Scoped access</strong>: <strong>Read</strong> or <strong>Write</strong> on one namespace, and optionally one <strong>Repository</strong> in it. Leave the repository empty and the key reaches every repository in the namespace, of every type. When you do name one, set <strong>Repo type</strong> if it's a dataset rather than a model. Use scoped keys for servers and CI.</li>
  <li><strong>Full Hub access</strong>: read, write and manage all your Hub repositories. Only a full key can delete a repository or make it public or private. Use it on your own machine.</li>
  <li><strong>Expiration</strong>: 7, 30 or 90 days, or never.</li>
</Unordered>

A scoped key never manages a repository, even with **Write**. A **Write** key on a namespace can upload, push and create repos there, and one limited to a repository can upload and push to it but not create repos. Changing a repository's visibility or settings, renaming it and deleting it need a full key: a scoped key gets `403`. In an organisation, the full key's account must also be an admin of it.

The console shows the key once, as `hip_<id>:<secret>`, with an `HF_TOKEN` line and a `docker login … --password-stdin` line to copy. Store it straight away: it can't be shown again. The list shows each key's id, its scope, and when it was created, expires and was last rotated.

<Unordered>
  <li><strong>Rotate</strong> gives the key a new secret and revokes the old one. Update every machine and CI job that uses it.</li>
  <li><strong>Revoke</strong> disables the key for good. Anything using it loses access, within about a minute.</li>
</Unordered>

:::note Don't see Hub keys yet?
Hub keys are rolling out in the console. Until you have them, an S3 master token from [Object Storage → Master Tokens](/use/console/s3#master-tokens) works as a full key, written `<access key id>:<secret key>` (the access key id already starts with `hip_`, as in `hip_AbC123:SECRET`). See [CLI and keys](/registry/cli#keys).
:::

The API token from <BgStyledText>Settings</BgStyledText> is not a Hub key, and Hub refuses it. It opens your whole account, so keep it off dev machines and CI, and use a Hub key you can limit and revoke instead.

:::warning Legacy robot logins ended on 15 December 2026
Robot logins (`robot$<namespace>+<name>`) from the old registry were retired on **15 December 2026** and no longer work for `docker login`. Create a `hip_` Hub key above (or run `hippius hub keys create`) and log in with `printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin`.
:::

## Hub plans

Your plan sets how much you can store and how many projects you can have. These are the plans at the time of writing. The console (and `hippius hub plans` / `GET /api/registry/plans/`) always shows the current ones.

| Plan        | Private storage | Public storage | Projects | Fair-use pulls / month | Price       |
| ----------- | --------------- | -------------- | -------- | ---------------------- | ----------- |
| **Free**    | **10 GiB**      | **100 GiB** *(after public exposure gate)* | 1 | ~100 GiB | Free |
| **Builder** | **75 GiB**      | **200 GiB**    | 1        | 500 GiB                | $5 / month *(also included in **Hippius Pro `$10/mo`**)* |
| **Pro**     | **250 GiB**     | **500 GiB**    | 3        | 1 TiB                  | $19 / month |
| **Team**    | **2 TiB**       | **5 TiB**      | 20       | 5 TiB                  | $99 / month |

<Screenshot src="/img/console/hub/plans.png" alt="Hub plans" dark raw />

**Public exposure gate (`public_exposure_locked`).** On the Free plan, `10 GiB` of private storage is available immediately (`$0` on Google, GitHub, or Apple sign-in, or after `$1` on wallet/hotkey accounts), while the **`100 GiB` public storage** allowance unlocks once your account reaches **`$5` in total real payments** OR **`$1` in real payments plus `7 days` of account age** (the same gate as public S3 buckets and custom CDN domains). Bittensor subnet teams publishing open models can also apply for public Hub access.

**Paying.** Hub plans are paid from your [account balance](/use/console/billing) and renew monthly. Paying a Hub plan by card directly is not available yet, so top up first if your balance is short, by card, Bitcoin, USDC, TAO, hAlpha or [gamma](/use/pay-with-gamma). Subscribing takes a few seconds to confirm. If it takes longer, give it a moment and refresh rather than subscribing again. Your namespace and keys stay exactly as they were.

Each plan card lists the plan's extras, such as priority support on paid plans. For scoped keys for CI, see [Hub keys](#hub-keys).

**Switching plans.** Hub has no one-step upgrade or downgrade. The console warns that confirming a second subscribe while a paid plan is active can create a second subscription and bill you for both. Cancel the current plan first, then subscribe to the new one. Do not subscribe twice.

**Cancelling.** When you cancel, your namespace stays available for a **30 day grace period**, and the Hub page shows the exact date it will be deleted. Subscribe again within that time and everything stays as it was.

:::danger After 30 days, your repositories are deleted
When the grace period ends, your namespace and everything in it, images and models, are permanently deleted.
:::

## Where to next

<Unordered>
  <li><a href="/registry">Hub Quickstart</a>: from nothing to your first push or pull in five minutes.</li>
  <li><a href="/registry/push">Push</a>: images and models from the CLI.</li>
  <li><a href="/registry/pull">Pull</a>: from Python, the CLI or Docker.</li>
  <li><a href="/registry/mirror">Mirror from Hugging Face</a>: copy a huggingface.co model into your namespace.</li>
  <li><a href="/use/console/billing">Billing</a>: top up your balance and see everything you pay for.</li>
</Unordered>
