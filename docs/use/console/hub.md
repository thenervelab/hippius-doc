---
id: hub
title: Hub
sidebar_label: Hub
slug: /use/console/hub
description: Store your container images and AI models on Hippius. Create your namespace, push your first image, control who can pull it, and choose a Hub plan.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## What Hub is for

Hub is where you keep your container images and AI models on Hippius. If you've used a container registry or the Hugging Face Hub, it works the same way: you push an image or a model from your machine, and pull it wherever you need it, whether that's a server, a CI pipeline or a teammate's laptop.

You push and pull from your terminal. The console is where you set Hub up, see what you've stored, decide who can pull it, and manage your plan. Find it under <BgStyledIconWithText text="Hub" icon="Box" /> in the sidebar.

<Screenshot src="/img/console/hub/overview.png" alt="The Hub page in the Hippius Console" dark raw />

:::info Hub used to be called Container Registry
Hub now serves the Hugging Face API at [`hub.hippius.com`](https://hub.hippius.com) for models and datasets, and the container registry at `registry.hippius.com` for images. The old `hippius-hub` CLI is replaced by the stock Hugging Face tools and stops working on **15 December 2026**. See [Moving from hippius_hub](/registry#moving-from-hippius_hub).
:::

## Create your namespace

Before you can push anything, you need a **namespace**. It's your own space on Hub, and its name becomes the first part of every image you push:

```
registry.hippius.com/<your-namespace>/my-app:v1
```

The first time you open Hub, the console asks you to choose one. Type a name, and as you type it tells you whether the name is free. Then click <BgStyledText>Create namespace</BgStyledText>. We set it up, which usually takes a few seconds.

<Screenshot src="/img/console/hub/setup.png" alt="Setting up a Hub namespace" dark raw />

A name can use lowercase letters, numbers and dashes, up to 63 characters, and can't start or end with a dash. Names are unique across Hippius, so someone else may already have the one you want.

:::warning Choose a name you're happy to keep
You can't rename or delete a namespace from the console, and it appears in every image path you push.
:::

Every account starts on the free Hub plan, so you do not subscribe before creating the first namespace. Creating it requires a balance of at least **$10** on the account, a spam check. A zero balance is refused. Top up on [Billing](/use/console/billing) first, by card, Bitcoin, USDC or TAO.

If you already created a namespace with the old `hippius-hub` CLI and the console says the name is taken, submit it anyway. The console recognises that it's yours and picks it up.

## Push your first image

Once your namespace exists, the console shows the commands for your account, with your namespace already filled in. You can copy them from the Hub page, or follow the short version here.

You need a `hip_` key: create one under [Hub keys](#hub-keys). Log Docker in with any username and the key as the password, passed on stdin, then push:

```bash
read -rs HF_TOKEN && export HF_TOKEN      # paste your hip_ key; it isn't shown or saved in history
printf '%s\n' "$HF_TOKEN" | docker login registry.hippius.com -u hippius --password-stdin

docker tag my-app:v1 registry.hippius.com/<your-namespace>/my-app:v1
docker push registry.hippius.com/<your-namespace>/my-app:v1
```

For AI models, use the Hugging Face client with Hippius Hub as its endpoint and the same key in `HF_TOKEN`:

```bash
pip install -U huggingface_hub
export HF_ENDPOINT=https://hub.hippius.com
hf upload <your-namespace>/my-model ./my-model
```

The [Hub Quickstart](/registry), [Push](/registry/push) and [Pull](/registry/pull) guides go through every option in more detail. To copy a model from huggingface.co, see [Mirror from Hugging Face](/registry/mirror).

## See what you've pushed

Everything you push shows up on the Hub page, grouped by repository. Repositories appear on their own the first time you push to them, so there's nothing to create in the console first.

Open a repository to see each version you've pushed, with its tags, size, and when it was last pushed and pulled. Open a version for the technical detail: its digest, every tag that points at it, and any labels it was pushed with.

A version with no tags hasn't gone anywhere. You can still pull it by its digest, as in `my-app@sha256:…`.

To delete a repository or a single version, use the three dots at the end of its row.

:::danger Deleting is permanent
We can't restore a deleted repository or version, and anything that pulls it will start failing.
:::

:::note Why the sizes look slightly different
Hub counts storage in binary units (GiB), the same way Docker does. A plan sold as 100 GB appears as 100 GiB here. It's the same amount of space.
:::

## Public or private

Each repository is public or private on its own.

<Unordered>
  <li><strong>Public</strong> means anyone can pull it, without logging in. A model or dataset repo is public unless you create it private.</li>
  <li><strong>Private</strong> means only your account, and keys you created that reach it, can pull it. An image repo starts private when your first <code>docker push</code> creates it.</li>
</Unordered>

The switch under <BgStyledText>Manage</BgStyledText> makes every repository already in your namespace public or private at once. To change one repository, use the Hugging Face API, as in [Public and private](/registry/push#public-and-private). Pushing always needs a key, whichever you choose.

<Screenshot src="/img/console/hub/manage.png" alt="Manage Hub" dark raw />

:::info Switching changes how much you can store
Each Hub plan has one storage allowance for private repositories and a larger one for public ones. When you switch, the repositories move to the other allowance, and the switch is refused if they would not fit. If you're close to full, check both figures on your plan before switching to private.
:::

## Hub keys

A Hub key is how your machines, scripts and CI log in to Hub: it is the `HF_TOKEN` for the Hugging Face tools, the password for git, and the password for `docker login`. Keys start with `hip_`. Find them under <BgStyledText>Manage</BgStyledText>, in the **Hub keys** section.

Click <BgStyledText>Create Hub key</BgStyledText>, give the key a name (`laptop`, `ci-release`), then choose:

<Unordered>
  <li><strong>Scoped access</strong>: <strong>Read</strong> or <strong>Write</strong> on one namespace, optionally only one repository. A key on a whole namespace reaches every repo type in it. Use this for servers and CI.</li>
  <li><strong>Full Hub access</strong>: read, write and manage all your Hub repositories. Use this on your own machine.</li>
  <li><strong>Expiration</strong>: 7, 30 or 90 days, or never.</li>
</Unordered>

A scoped key never manages a repository, even with **Write**. A **Write** key on a namespace can upload, push and create repos there, and one limited to a repository can upload and push to it but not create repos. Changing a repository's visibility or settings, renaming it and deleting it need a full key: a scoped key gets `403`. In an organisation, the full key's account must also be an admin of it.

The console shows the key once, with an `HF_TOKEN` line and a `docker login … --password-stdin` line to copy. Store it straight away. From the list you can rotate a key (a new secret, the old one stops working) or revoke it.

:::note Don't see Hub keys yet?
Hub keys are rolling out in the console. Until you have them, an S3 master token from [Object Storage → Master Tokens](/use/console/s3#master-tokens) works as a full key, written `<access key id>:<secret key>` (the access key id already starts with `hip_`, as in `hip_AbC123:SECRET`). See [CLI and keys](/registry/cli#keys).
:::

The API token from <BgStyledText>Settings</BgStyledText> is not a Hub key, and Hub refuses it. It opens your whole account, so keep it off machines and CI that only need Hub.

:::warning Robot logins end on 15 December 2026
Namespaces created on the old registry also have a robot login (`robot$<namespace>+<name>`). It still works for `docker login` until **15 December 2026**, then stops. Replace it with a Hub key before then.
:::

## Hub plans

Your plan sets how much you can store and how many projects you can have. These are the plans at the time of writing. The console always shows the current ones.

| Plan        | Private storage | Public storage | Projects | Fair-use pulls / month | Price       |
| ----------- | --------------- | -------------- | -------- | ---------------------- | ----------- |
| **Free**    | 25 GB           | 100 GB         | 1        | ~100 GB                | Free        |
| **Builder** | 75 GB           | 200 GB         | 1        | 500 GB                 | $5 / month  |
| **Pro**     | 250 GB          | 500 GB         | 3        | 1 TB                   | $19 / month |
| **Team**    | 2 TB            | 5 TB           | 20       | 5 TB                   | $99 / month |

<Screenshot src="/img/console/hub/plans.png" alt="Hub plans" dark raw />

**Paying.** Hub plans are paid from your [account balance](/use/console/billing) and renew monthly. Paying a Hub plan by card directly is not available yet, so top up first if your balance is short, by card, Bitcoin, USDC or TAO. Subscribing takes a few seconds to confirm. If it takes longer, give it a moment and refresh rather than subscribing again. Your namespace and keys stay exactly as they were.

Live extras on the catalog: multi-region edge cache (EU + US), vulnerability scanning on push, audit log API on Pro and above, priority support on paid plans. Scoped keys for CI: see [Hub keys](#hub-keys).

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
