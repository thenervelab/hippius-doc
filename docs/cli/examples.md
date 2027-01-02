---
id: examples
title: Hippius command line examples
sidebar_label: Examples
slug: /cli/examples
description: Common jobs with the Hippius command line as copyable snippets. Sign-in, billing, Drive plans, S3 with an AWS profile, Hub keys, VMs, sandboxes, DNS, CDN, Kubernetes, teams, support and automation.
---

Each block is one journey, in order. Reads change nothing. A write shown with `--dry-run` sends nothing; run it again with `--yes` instead to do it. A line that has `--yes` acts at once. Most creates need an activated account: see [Balance](/cli#balance). Replace `<...>` with an id or name from an earlier answer.

They come from [docs/user-journeys.md](https://github.com/thenervelab/hippius-cli/blob/main/docs/user-journeys.md), run against the live API before each release.

## 1. First run and login

```bash
hippius version
hippius --help
hippius auth status                      # exit 1 `auth` until a token is stored
hippius auth login                       # approve in the browser
hippius auth status
```

## 2. Account and billing

```bash
hippius account get
hippius account notifications get
hippius account members list
hippius billing balance
hippius billing subscriptions
hippius billing transactions list --limit 5
hippius billing summary
hippius billing usage
hippius billing invoices list --limit 5
hippius billing profile get
hippius billing auto-reload get
hippius billing auto-reload history --limit 5
hippius billing top-up --amount 10 --method card --dry-run
```

## 3. Drive

```bash
hippius drive plans
hippius drive subscription get
hippius drive subscription history --limit 5
hippius drive subscription subscribe --plan solo --dry-run
hippius drive subscription change --plan duo --dry-run
hippius drive subscription cancel --dry-run
```

## 4. S3, with an AWS profile

Create a bucket, a sub token scoped to it, and an AWS CLI profile from that token; the objects themselves move with `aws s3 cp`. A command that issues a secret writes it to a file here: `--secret-file` creates a new file of mode 0600 that holds the secret alone, the JSON on stdout names that file as `secret_file` in place of the secret, and the file is deleted once it has been used. `hippius s3 configure --from-token-file` reads the secret from the file `secret_file` names, a relative path from the current directory, so run both commands from the same directory.

Bucket names are unique across Hippius, so replace `photos` with a name of your own. The last lines need AWS CLI 2.13 or later (or 1.29), which reads the endpoint from the profile.

```bash
hippius s3 plans
hippius s3 subscription get
hippius s3 buckets list
hippius s3 buckets objects list <bucket> --limit 10
hippius s3 buckets acl list
hippius s3 tokens list
hippius s3 subscription subscribe --plan pro --dry-run
hippius s3 buckets create photos --yes
hippius s3 buckets acl get photos
hippius --json s3 tokens create --kind sub --name photos-ci --scope-type single-bucket --bucket photos --action read --action write --secret-file s3.secret --yes > s3-token.json
hippius s3 configure --aws-profile hippius --from-token-file s3-token.json
rm s3.secret s3-token.json
aws --profile hippius s3 ls s3://photos
hippius s3 tokens revoke --kind sub <token_id> --yes
hippius s3 buckets delete photos --yes
```

## 5. Hub, with a CI key

A Hub key replaces the robot logins of the old registry. The answer names the key's `login` and a `docker_login_command` that reads the secret on stdin. For models, use `hf` with a Hub key: see the [Hub quickstart](/registry) and [CLI and keys](/registry/cli#keys).

A new account has no Hub namespace, and until it does, `hub usage`, `hub repositories list` and `hub keys list` exit 1 `permission`. Create it once. The name is unique across Hippius.

```bash
hippius hub plans
hippius hub subscription get
hippius hub namespace status
hippius hub namespace create <namespace> --yes    # once; choose your own name
hippius hub usage
hippius hub repositories list
hippius hub models list --limit 5
hippius hub keys list
hippius hub subscription subscribe --plan Builder --dry-run
hippius --json hub keys create --name ci --role push --expires-in 30 --secret-file hub-key.secret --yes > hub-key.json
jq -r .docker_login_command hub-key.json      # run it with < hub-key.secret
rm hub-key.secret hub-key.json
hippius hub keys delete <key_id> --yes
```

## 6. Compute, with an SSH key

A VM launched by `hippius` has no firewall rules, so every port of its public IPv4 is closed (a console launch opens 22 by default). `hippius compute vms create … --public-ip --open-ssh --yes` opens SSH at launch, and `--open-port 443` another TCP port; both accept every IPv4 address. To limit the sources, use `hippius compute firewall update`: the file below opens SSH to one address and the web to everyone.

```bash
hippius compute regions
hippius compute flavors
hippius compute prices
hippius compute public-prices                # needs no token
hippius compute quota
hippius compute feasibility --flavor small
hippius compute vms list
hippius compute ssh-keys list --all
hippius compute public-ip availability
mkdir -p -m 700 ~/.ssh
ssh-keygen -q -t ed25519 -N '' -f ~/.ssh/hippius
hippius compute ssh-keys create --name laptop --public-key-file ~/.ssh/hippius.pub --yes
hippius compute vms create --flavor small --name web-1 --ssh-key-id <key_id> --dry-run
hippius compute vms create --flavor small --name web-1 --ssh-key-id <key_id> --yes
hippius compute public-ip create <vm_id> --dry-run
hippius compute vms get <vm_id>
cat > ~/firewall.json <<'EOF'
{"rules": [
  {"protocol": "tcp", "ports": ["22"], "source_cidrs": ["203.0.113.7/32"], "description": "ssh from my address"},
  {"protocol": "tcp", "ports": ["80", "443"], "description": "web"}
]}
EOF
hippius compute firewall update <vm_id> --rules-file ~/firewall.json --dry-run
hippius compute vms stop <vm_id> --yes
hippius compute vms delete <vm_id> --yes
```

## 7. Confidential Sandboxes

The sign-in needs the `sandbox` scope, which is opt-in. A sandbox is billed from the moment it is ready until it is deleted or its `--ttl` ends. More in [Confidential Sandboxes](/use/compute/sandboxes).

```bash
hippius auth login --scopes billing,compute,dns,read,registry,storage,sandbox
hippius sandbox list
hippius sandbox create --template python-3.12 --flavor nano --ttl 900 --dry-run
hippius sandbox create --template python-3.12 --flavor nano --ttl 900 --yes
hippius sandbox cp ./job.py <sandbox_id>:/workspace/job.py
hippius sandbox exec <sandbox_id> -- python3 /workspace/job.py
hippius sandbox delete <sandbox_id> --yes
```

## 8. DNS

A change to a record is live at once, and `records create` and `records update` don't ask first. Look at the dry run. More in [Authoritative DNS](/use/dns).

```bash
hippius dns prices                       # needs no token
hippius dns zones list
hippius dns zones create example.com --dry-run
hippius dns records list <zone_id>
hippius dns records create <zone_id> --record-type TXT --name _test --content hello --dry-run
```

## 9. CDN

```bash
hippius cdn prices
hippius cdn regions
hippius cdn estimate --traffic FR=100 --requests 1000000
hippius cdn zones list
hippius cdn lists list
hippius cdn waf get <zone_id>
hippius cdn zones create --name site --bucket photos --dry-run
```

## 10. Private network and Kubernetes

A new account has no private network, and `network peers list` and `network vpcs list` exit 1 `permission` until it does. `hippius network create` makes it, once; the first `hippius network get` does too, so it is confirmed. The kubeconfig needs the cluster's key file: the one the console saved when it created the cluster, or the one `hippius compute kubernetes clusters create --output-file` wrote. `hippius` refuses a key file that other users can read, or one in a directory they can write.

```bash
hippius network create --yes             # once
hippius network get --yes
hippius network peers list
hippius network vpcs list
hippius compute kubernetes clusters list
hippius compute kubernetes clusters refusals
chmod 600 ~/hippius-cluster-prod.key
hippius compute kubernetes clusters kubeconfig <cluster_id> --cluster-key-file ~/hippius-cluster-prod.key --output-file ~/.kube/hippius --dry-run
```

## 11. Team, projects, and billing accounts

```bash
hippius account members list
hippius account invites list
hippius account invites create --email teammate@example.com --dry-run
hippius account projects list
hippius account billing-accounts list
hippius account projects use <project_id>
hippius account projects use default
hippius account billing-accounts use <billing_account_id>
hippius account billing-accounts use default
hippius account use <account_id>                # act in a shared account
hippius account use self
```

## 12. Support

```bash
hippius support tickets list --limit 5
hippius support tickets get <ticket_id>
echo 'What happened, and what you expected.' > ~/ticket.txt
hippius support tickets create --subject 'VM will not start' --body-file ~/ticket.txt --dry-run
```

## 13. Agent and automation

A program finds a command with `--help` or `hippius schema <path>`, reads JSON, and branches on error codes. The whole schema is over 300 KB, so filter it, as below, before it reaches a context. Full playbook: [For agents](/cli/agents).

```bash
hippius schema | jq -r '.commands[] | select(.effect != "read_only") | .path | join(" ")'
AI_AGENT=1 hippius compute vms list                      # JSON without a flag
hippius compute ssh-keys list --all --json               # one array, every page
hippius s3 buckets create photos --dry-run --json
hippius s3 buckets delete photos --json                  # exit 2 `confirmation_required`: no --yes
hippius s3 tokens create --kind sub --bucket photos --yes --json   # exit 2 `reveal_required`: no --reveal
hippius compute vms list --bogus --json                  # exit 2 `usage`
```

## 14. Token hygiene

```bash
hippius auth login                       # a scoped token, through the browser
hippius auth tokens list                 # what is stored, never a value
ls -l ~/.hippius/config.toml         # mode 0600, owner only
hippius auth status                      # a four-character preview, never the token
hippius account list --debug             # request lines with no header, no token
hippius auth logout --yes                # revokes the token the browser sign-in issued
HIPPIUS_TOKEN="$CI_TOKEN" hippius account list    # a token from a secret variable, stored nowhere
```
