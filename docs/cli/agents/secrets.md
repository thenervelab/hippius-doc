---
id: secrets
title: Secrets
sidebar_label: Secrets
slug: /cli/agents/secrets
description: "How hippius issues S3 and Hub keys and database credentials once, writes them to private files with --secret-file or --credentials-dir, and which secrets go in only from the user's own files."
---

Read this before a command that creates or rotates a key, or creates a database.

An issued S3 or Hub secret is printed once and never again: a later read shows `secret: null` and a short preview. If it is lost, rotate it. A presigned URL and a Kubernetes backup's download links are made fresh on each call, and are secrets too. A command whose answer holds a secret needs `--reveal`, or it exits 2 `reveal_required` and sends nothing. `hippius schema` marks them with `reveal`.

## Keep it out of the transcript

Don't print a secret to stdout you read. Send it to a file:

- **`--secret-file <path>`.** Taken by the commands that issue an S3 token, a Hub key, a Hub robot secret, or a Hermes dashboard session token; their `--help` shows it. It writes the secret alone to a new file of mode 0600 and prints the path in its place, and conflicts with `--reveal`.
- **`--credentials-dir <dir>`.** Taken by the database create and restore. It writes `client.crt`, `client.key`, `ca.crt`, `credentials.json`, and a `.env` with the `PG*` variables into an existing private directory. Load the variables with `set -a; . <dir>/.env; set +a`.

`--secret-file` refuses a path where anything exists. `--credentials-dir` refuses a symlink or a directory that already holds one of the five files. Both refuse a directory others can write. If writing fails after the secret was issued, the whole answer goes to stdout so the secret is not lost: that output then holds it.

```sh
hippius s3 tokens create --kind sub --bucket photos --action read --action write --secret-file s3.secret --yes > token.json
hippius s3 configure --from-token-file token.json --aws-profile hippius
hippius hub keys create --name ci --role push --secret-file ci.secret --yes
```

With `--from-token-file`, `hippius s3 configure` reads the secret from the file the token document names, so run it from the same directory as the create. For the Hub, pass the secret file to `docker login --password-stdin`. Delete the secret file and the token document once the secret is stored where it is used.

## Secrets that go in, not out

- A DNS provider credential (`--credentials-file` of `hippius cdn hostnames dns-setup`) and App Engine secret values (`--secrets-file` of `hippius compute app-engine apps create`, `apps update`, and `apps push-secrets`) come only from a file that is the user's own, mode 0600, not a symlink, in a directory no one else can write. Ask the user to create it; don't write the values into it yourself. With `x-hippius.secrets_source: owner`, `apps create` and `apps update` refuse `--secrets-file`; provision secrets directly to the attested guest over RA-TLS `:9443` with `hippius compute app-engine apps push-secrets` and a mode-0600 Ed25519 key (`--owner-key-file`).
- A sandbox's secret environment variables go in the file `--env-file` of `hippius sandbox create` and `hippius sandbox exec` names, held to the same checks.
- A Bittensor hotkey's words go only in the file `--hotkey-file` names.
- An S3 secret key (`--secret-key-file` of `hippius s3 configure`), an invite token (`--token-file` of `hippius account invites accept`), and a Kubernetes cluster key (`--cluster-key-file`) are read from files too. The API token goes only to `hippius auth login`, on the user's machine, and so does the drive extension's own (`hippius auth login --extension drive --paste`), kept in the profile's drive slot. `hippius auth tokens list` shows every stored token without its value.

`--debug` prints each request's method, its URL with query values redacted, and its status, never a header or a body, so its lines are safe to show.
