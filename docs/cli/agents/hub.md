---
id: hub
title: Hub
sidebar_label: Hub
slug: /cli/agents/hub
description: "How the hippius-hub registry commands map to hippius hub commands for the namespace, its plan, and its CI keys."
---

Read this when the user mentions Hippius Hub, a container registry namespace, or `hippius-hub`.

`hippius` manages the Hub namespace, its plan, and its CI keys with the API token. `docker`, `oras`, or `hippius-hub` move the images and models. The names differ from the `hippius-hub registry` commands, so map them here rather than guess:

| `hippius-hub registry` | `hippius` |
| --- | --- |
| `plans` | `hippius hub plans` |
| `check NAME` | `hippius hub namespace availability my-models` |
| `provision NAME` | `hippius hub namespace create my-models --secret-file robot.secret --yes` |
| `status` | `hippius hub namespace status` |
| `me` | `hippius hub namespace get` |
| `rotate-token` | `hippius hub keys create --name ci --role push --secret-file ci.secret --yes`: the API retired the robot login, and a key replaces it |
| `publicity public` | `hippius hub namespace update --visibility public --public --yes` |
| `repos` | `hippius hub repositories list` |
| `artifacts REPO` | `hippius hub artifacts list my-models/app` |
| `usage` | `hippius hub usage` |
| `keys list` | `hippius hub keys list` |
| `keys create NAME --role push` | `hippius hub keys create --name ci --role push --secret-file ci.secret --yes` |
| `keys show`, `rotate`, `revoke` | `hippius hub keys get 12`, `hippius hub keys rotate 12 --secret-file new.secret --yes`, `hippius hub keys delete 12 --yes` |
| `subscribe PLAN` | `hippius hub subscription subscribe --plan Builder --yes` |
| `subscriptions` | `hippius hub subscription get` |

The keys the console calls CI keys are the keys group, as in `hippius hub keys list`. Creating a namespace needs a positive balance, and a new namespace is public: anyone can pull until `hippius hub namespace update --visibility private --yes`. Subscribing while a paid plan is active needs `--replace`, which cancels the active paid plans first. To push images, pass a key's secret file to `docker login --password-stdin`; `hippius-hub` ignores `HIPPIUS_TOKEN` for registry calls.
