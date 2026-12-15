---
id: hub
title: Hub
sidebar_label: Hub
slug: /cli/agents/hub
description: "How the hippius-hub registry commands map to hippius hub commands for the namespace, its plan, and its CI keys."
---

Read this when the user mentions Hippius Hub, model weights, or an OCI container registry namespace.

`hippius` manages the Hub namespace, its plan, and its scoped CI keys with the API token. Stock `huggingface_hub` (`hf`), `docker`, and `oras` move models and container images; the old `hippius_hub` client is retired.

| Task | `hippius` |
| --- | --- |
| List plans | `hippius hub plans` |
| Check a namespace name | `hippius hub namespace availability my-models` |
| Create the namespace | `hippius hub namespace create my-models --yes` |
| Read provisioning status | `hippius hub namespace status` |
| Read the active namespace | `hippius hub namespace get` |
| Set namespace visibility | `hippius hub namespace update --visibility private --yes` |
| List repositories | `hippius hub repositories list` |
| List artifacts in a repo | `hippius hub artifacts list my-models/app` |
| Read storage usage | `hippius hub usage` |
| List CI keys | `hippius hub keys list` |
| Create a scoped CI key | `hippius hub keys create --name ci --role push --secret-file ci.secret --yes` |
| Inspect, rotate, or delete a key | `hippius hub keys get 12`, `hippius hub keys rotate 12 --secret-file new.secret --yes`, `hippius hub keys delete 12 --yes` |
| Subscribe to a paid plan | `hippius hub subscription subscribe --plan Builder --yes` |
| Read active subscriptions | `hippius hub subscription get` |

The keys the console calls CI keys are the keys group, as in `hippius hub keys list`. Wallet-only accounts activate with a `$1` deposit via `x402` USDC, Gamma, TAO, or hAlpha (`$5` minimum by card) using `hippius billing top-up`; OAuth accounts include private Hub storage in their free allowance. Public Hub repositories and public visibility (`hippius hub namespace update --visibility public --public --yes`) require passing the public exposure gate (`public_exposure_locked`: `$5` in total payments, or `7` days after the first `$1` payment; inspect via `hippius billing free-tier`). Subscribing while a paid plan is active needs `--replace`, which cancels the active paid plans first. Pass a CI key's secret file to `hf` (`HF_TOKEN`) or `docker login --password-stdin`.
