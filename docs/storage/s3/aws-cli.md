---
id: aws-cli
title: Using AWS CLI with Hippius Object Storage
sidebar_label: AWS CLI
slug: /storage/s3/aws-cli
---

import Unordered from '@site/src/components/Unordered';

# Using AWS CLI with Hippius Object Storage

The AWS CLI works out of the box with Hippius Object Storage. `aws s3` works as on AWS. For `aws s3api`, see which operations are supported in the [Compatibility matrix](/storage/s3/compatibility).

## Prerequisites

<Unordered>
  <li>AWS CLI installed: <a href="https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html">docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html</a></li>
  <li>Hippius S3 credentials (<code>hip_...</code>) — minted headlessly with <code>hippius</code> (<code>pip install --upgrade hippius</code> → <code>hippius auth wallet --generate --phrase-file ~/.config/hippius/wallet.key --yes</code>, then pay $1 as in the <a href="/use/quickstart">Quickstart</a>, for <strong>10 GiB free private S3</strong>) or in the browser at <a href="https://console.hippius.com">console.hippius.com</a> (Google, GitHub, or Apple sign-in includes <strong>2 GiB free private S3 at $0</strong>, and <strong>10 GiB</strong> after $1; card top-ups start at $5 and crypto top-ups at $1).</li>
</Unordered>

## Configuration

If you use `hippius`, you can mint credentials, configure `~/.aws/credentials` and `~/.aws/config`, and create your first bucket without opening a browser:

Bucket names are shared by all accounts. Replace `my-bucket` here and in every command on this page with a name of your own, or `mb` answers `BucketAlreadyExists`.

```bash
mkdir -p -m 700 ~/.config/hippius
(umask 077; hippius --json s3 tokens create --kind master --reveal --yes > ~/.config/hippius/s3-token.json)
hippius s3 configure --from-token-file ~/.config/hippius/s3-token.json --aws-profile hippius
rm ~/.config/hippius/s3-token.json
hippius s3 buckets create my-bucket --yes
```

Or set up a named AWS CLI profile manually:

```bash
aws configure --profile hippius
```

Enter when prompted:

<Unordered>
  <li><strong>AWS Access Key ID</strong>: your access key</li>
  <li><strong>AWS Secret Access Key</strong>: your secret key</li>
  <li><strong>Default region</strong>: <code>decentralized</code></li>
  <li><strong>Default output format</strong>: <code>json</code> (or leave blank)</li>
</Unordered>

Or set environment variables for one-off commands:

```bash
export AWS_ACCESS_KEY_ID="YOUR_ACCESS_KEY"
export AWS_SECRET_ACCESS_KEY="YOUR_SECRET_KEY"
export AWS_DEFAULT_REGION="decentralized"
```

## Shortcut: let the Hippius CLI write the profile {#shortcut-hippius-s3-configure}

[`hippius`](/cli), the Hippius command line, writes the whole profile for you from a token it creates: the key pair, `region = decentralized`, path-style addressing and `endpoint_url = https://s3.hippius.com`.

```bash
# A sub token needs a master token on the account first (else: s3_master_key_required), see Configuration above.
hippius --json s3 tokens create --kind sub --name laptop --scope-type single-bucket \
  --bucket my-bucket --action read --action write --secret-file token.secret --yes > token.json
hippius s3 configure --aws-profile hippius --from-token-file token.json
rm -f token.secret token.json
```

`--secret-file` writes the secret alone to a new file of mode 0600, so it never shows on screen, and the answer on stdout names that file in place of the secret. `hippius s3 configure --from-token-file` reads the secret from the file `secret_file` names, a relative path from the current directory, so run both commands from the same directory.

For an existing key, pass `--access-key-id YOUR_ACCESS_KEY --secret-key-file -` and paste the secret on stdin instead. AWS CLI 2.13 and 1.29 and later read `endpoint_url` from the profile, so `--profile hippius` alone is enough. Older versions ignore it: pass `--endpoint-url` as below.

## The Endpoint URL

:::warning Needed unless your profile sets it
Pass `--endpoint-url https://s3.hippius.com` to every command, unless your profile carries `endpoint_url` and your AWS CLI reads it (see above). Without it, the AWS CLI sends requests to Amazon's servers and they will fail.
:::

Connection details: [Getting Started](/use/quickstart#connection-details). Always use `https://s3.hippius.com`. ACLs and presigned URLs: [Advanced Usage](/storage/s3/advanced).

:::tip Pro Tip: Create a Shell Alias
Typing the endpoint URL and profile flag every time is tedious. Add these aliases to your `~/.bashrc` or `~/.zshrc`:

```bash
alias hs3='aws s3 --profile hippius --endpoint-url https://s3.hippius.com'
alias hs3api='aws s3api --profile hippius --endpoint-url https://s3.hippius.com'
```

Now you can just type:
`hs3 ls` or `hs3 mb s3://my-bucket`
:::

## Common operations

*The examples below use the full command syntax. If you set up the alias above, you can replace `aws s3 ...` with `hs3 ...`.*

### List buckets

```bash
aws s3 ls --profile hippius --endpoint-url https://s3.hippius.com
```

### Create a bucket

```bash
aws s3 mb s3://my-bucket --profile hippius --endpoint-url https://s3.hippius.com
```

### Upload a file

```bash
aws s3 cp ./file.txt s3://my-bucket/ \
  --profile hippius --endpoint-url https://s3.hippius.com
```

### Upload a folder

```bash
aws s3 cp ./my-folder s3://my-bucket/my-folder --recursive \
  --profile hippius --endpoint-url https://s3.hippius.com
```

### Sync a folder

```bash
aws s3 sync ./my-folder s3://my-bucket/my-folder \
  --profile hippius --endpoint-url https://s3.hippius.com
```

### Download a file

```bash
aws s3 cp s3://my-bucket/file.txt ./downloads/ \
  --profile hippius --endpoint-url https://s3.hippius.com
```

### List objects in a bucket

```bash
aws s3 ls s3://my-bucket/ --profile hippius --endpoint-url https://s3.hippius.com
```

### Delete a file

```bash
aws s3 rm s3://my-bucket/file.txt \
  --profile hippius --endpoint-url https://s3.hippius.com
```

### Delete a bucket (must be empty)

```bash
aws s3 rb s3://my-bucket \
  --profile hippius --endpoint-url https://s3.hippius.com
```

Add `--force` to delete the objects first. A bucket with versioning also keeps old versions: see [Deleting a bucket and all its contents](/use/troubleshooting#deleting-a-bucket-and-all-its-contents).

## Presigned URLs

Generate a time-limited download link (no credentials required to use it):

```bash
aws s3 presign s3://my-bucket/file.txt \
  --expires-in 3600 \
  --profile hippius \
  --endpoint-url https://s3.hippius.com
```

Default expiry is 1 hour (3600 seconds). Max is 7 days (604800 seconds).

## Access control

Make a bucket publicly readable. Public S3 buckets require passing the **public exposure gate** (`$5` in total real payments, or `$1` real payment + 7 days account age; otherwise `403 public_exposure_locked` is returned — presigned URLs above work immediately on private buckets). New buckets block public access, so turn off the policy flags first, then set a public-read policy:

```bash
aws s3api put-public-access-block \
  --bucket my-bucket \
  --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=false,RestrictPublicBuckets=false \
  --profile hippius \
  --endpoint-url https://s3.hippius.com

aws s3api put-bucket-policy \
  --bucket my-bucket \
  --policy '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":"*","Action":"s3:GetObject","Resource":"arn:aws:s3:::my-bucket/*"}]}' \
  --profile hippius \
  --endpoint-url https://s3.hippius.com
```

See [Advanced Usage](/storage/s3/advanced#make-a-bucket-or-object-public) for ACLs and Object Ownership. Presigned URLs, sub-tokens, and public buckets are on that page too.