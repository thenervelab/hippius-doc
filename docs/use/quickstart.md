import Screenshot from '@site/src/components/Screenshot';
import BgStyledText from '@site/src/components/BgStyledText';
import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Object Storage Quickstart: Store Your First Object

Hippius Object Storage is a distributed, S3-compatible storage service. You can onboard **headlessly from a terminal or AI agent** with a local wallet key and `$1`, or **in the browser** with Google, GitHub, or Apple sign-in.

:::info Monthly Free Starter Allowance
- **After `$1` on any rail (`x402` USDC on Base, SN75 Gamma, TAO, hAlpha, or `$5+` card):** **`10 GiB` private S3** included every month (active while real payments in the last 365 days are `>= $1` or real balance is `>= $1`, 1 allowance per payer), plus `10 GiB` private Hub, `10 h/month` `nano` Confidential Sandboxes, `3` DNS zones, and `50 GB/mo` Europe CDN. Your first `$5+` deposit on any rail also earns a **`$5 -> $10` 30-day welcome match**.
- **Browser OAuth sign-in at `$0` (Google, GitHub, Apple):** **`2 GiB` private S3** immediately at `$0` (`10 GiB` once you add `$1+`).
- **Hippius Pro (`$10/month` all-inclusive):** **`100 GiB` S3** + `100 GiB` Drive + Hub Builder + `1` DNS Pro zone + `50 GB/mo` EU CDN + `$5/mo` compute & sandboxes envelope.
- **Beyond your free allowance:** pay as you go at **`$6` per TiB per month**, billed hourly from your account balance (or choose an [Object Storage plan](/use/console/billing#s3-plans-and-pay-as-you-go) from 10 TB up).
- **Public buckets (`public_exposure_locked`):** private buckets and presigned download links work right away with zero S3 egress fees; public S3 buckets unlock at **`$5` total real payments** or **`7 days` after your first `$1` payment**.
:::

## 1. Create an Account, Activate & Mint S3 Credentials

Choose **Headless Agent / CLI (`hippius`)** for zero-browser onboarding, or **Browser Console** for interactive web setup:

<Tabs groupId="s3-onboarding">
<TabItem value="cli" label="Headless Agent / CLI (hippius)" default>

```bash
# 1. Install the Hippius CLI (`hippius` 0.29+, published on PyPI as `hippius` — never `pip install hipc`)
#    Or connect an MCP coding agent: claude mcp add hippius -- uvx --from hippius hippius mcp
pip install --upgrade hippius
#    Debian and Ubuntu 23.04+ answer `externally-managed-environment`: use `pipx install hippius`

# 2. Create an account from a local 12-word wallet key (no browser or email required)
#    (Bittensor SN75 hotkey alternative: btcli --json service key create --netuid 75 -H <hotkey>)
hippius auth wallet --generate --phrase-file ~/.config/hippius/wallet.key --yes

# 3. Pay at least $1 to unlock the 10 GiB monthly Free Starter Allowance. With x402 (USDC on Base,
#    gas covered) this takes two commands. The first prints a payment challenge and moves no money:
hippius billing top-up --method x402 --amount 1 --yes
#    Sign the challenge with the EVM wallet that holds the USDC (not the key from step 2), using
#    an x402 client (this signing step was not tested; for a first setup, Gamma or the console
#    is simpler). Save the base64 payload as x402-payment.txt, readable only by you, then:
hippius billing top-up --method x402 --amount 1 --payment-signature-file x402-payment.txt --yes
#    Or pay with 1.0 SN75 Gamma (see the Pay with Gamma page), or top up in the console

# 4. Mint a Master S3 Token (saved to a mode-0600 file), write an AWS CLI profile, and create a bucket
mkdir -p -m 700 ~/.config/hippius
(umask 077; hippius --json s3 tokens create --kind master --reveal --yes > ~/.config/hippius/s3-token.json)
hippius s3 configure --from-token-file ~/.config/hippius/s3-token.json --aws-profile hippius
rm ~/.config/hippius/s3-token.json

# Bucket names are shared by all accounts, so make yours unique
export BUCKET="my-first-bucket-$(date +%s)"
hippius s3 buckets create "$BUCKET" --yes
```

The key pair is now in `~/.aws/credentials` under `[hippius]`. Copy it from there into the Python and JavaScript examples below. For the AWS CLI example, run `export AWS_PROFILE=hippius` in place of the three key and region exports.

For least-privilege apps and CI jobs, mint a bucket-scoped sub-token instead (`hippius s3 tokens create --kind sub --bucket "$BUCKET" --action read --action write --secret-file ~/.config/hippius/s3.secret --yes`).

</TabItem>
<TabItem value="browser" label="Browser Console (OAuth or Access Key)">

### Create an Account

<Ordered>
  <li>Go to <a href="https://console.hippius.com">console.hippius.com</a>.</li>
  <li>Sign in with <BgStyledText>Google</BgStyledText>, <BgStyledText>GitHub</BgStyledText>, or <BgStyledText>Apple</BgStyledText> (includes <strong>2 GiB free private S3</strong> at $0), or with a 12-word <BgStyledText>Access Key</BgStyledText> (no browser extension required).</li>
</Ordered>

### Top Up Your Balance (Optional at $0 on OAuth; $1 Unlocks 10 GiB)

OAuth accounts can test private buckets right away within their **2 GiB** `$0` allowance. Adding **`$1+`** unlocks the full **10 GiB** monthly Free Starter Allowance (required before creating buckets on `$0` wallet/access-key accounts), and your first **`$5+`** deposit on any rail receives a **`$5 -> $10` 30-day welcome match**:

<Ordered>
  <li>In the console, go to <BgStyledText>Billing</BgStyledText>.</li>
  <li>Click <BgStyledText>+ Top up</BgStyledText> and pay by <strong>USDC</strong> on Base (min $1), <strong>TAO</strong> (min $1 from connected wallet; min $20 manual deposit), <strong>hAlpha</strong> on the <strong>Hippius</strong> tab (min $1), <strong>card</strong> (min $5), or <strong>Bitcoin</strong> (min $20).</li>
</Ordered>

You can also pay with **gamma** (`1.0` gamma = `$1`) from a Bittensor subnet 75 hotkey outside the console; see [Pay with Gamma](/use/pay-with-gamma).

### Create S3 Credentials

<Ordered>
  <li>In the console, go to <BgStyledText>Object Storage</BgStyledText> → <BgStyledText>Buckets</BgStyledText>.</li>
  <li>Click <BgStyledText>+ Create Master Token</BgStyledText>.</li>
  <li>Save your <strong>Access Key ID</strong> (starts with <code>hip_</code>) and <strong>Secret Key</strong>.</li>
</Ordered>

:::warning
Store your secret key securely — it cannot be retrieved after creation.
:::

<Screenshot src="/img/getting-started/master-token.png" alt="Master Token Created screen" dark />

</TabItem>
</Tabs>

A master token can do everything on your account. Scoped sub-tokens, rotation, and ACLs are in [Advanced Usage](/storage/s3/advanced#give-an-app-scoped-credentials).

## Connection Details {#connection-details}

| Setting | Value |
|---|---|
| **Endpoint** | `https://s3.hippius.com` |
| **Region** | `decentralized` |
| **Signature** | AWS Signature V4 |
| **Addressing** | Path-style |

Always use `https://s3.hippius.com`. Wallets and browser extensions are not used for S3 auth. Your credentials are the `hip_` access key and its secret.

## Upload a File

<Tabs>
<TabItem value="python" label="Python (minio)">

```bash
pip install minio
```

```python
import os
import time
from io import BytesIO

from minio import Minio

client = Minio(
    "s3.hippius.com",
    access_key="YOUR_ACCESS_KEY",
    secret_key="YOUR_SECRET_KEY",
    secure=True,
    region="decentralized",
)

# Bucket names are shared by all accounts. Uses $BUCKET if set, else a new unique name
bucket = os.environ.get("BUCKET") or f"my-first-bucket-{int(time.time())}"
if not client.bucket_exists(bucket):
    client.make_bucket(bucket)

content = b"Hello from Hippius!"
client.put_object(
    bucket,
    "hello.txt",
    BytesIO(content),
    length=len(content),
    content_type="text/plain",
)

print(f"Uploaded to {bucket}")
```

</TabItem>
<TabItem value="javascript" label="JavaScript (minio)">

```bash
npm install minio
```

Save both JavaScript blocks, this one and the download one below, in `quickstart.mjs` and run `node quickstart.mjs`.

```javascript
import * as Minio from "minio";

const client = new Minio.Client({
  endPoint: "s3.hippius.com",
  port: 443,
  useSSL: true,
  accessKey: "YOUR_ACCESS_KEY",
  secretKey: "YOUR_SECRET_KEY",
  region: "decentralized",
});

// Bucket names are shared by all accounts. Uses $BUCKET if set, else a new unique name
const bucket = process.env.BUCKET || `my-first-bucket-${Date.now()}`;
if (!(await client.bucketExists(bucket))) {
  await client.makeBucket(bucket, "decentralized");
}

const content = Buffer.from("Hello from Hippius!");
await client.putObject(bucket, "hello.txt", content, {
  "Content-Type": "text/plain",
});

console.log(`Uploaded to ${bucket}`);
```

</TabItem>
<TabItem value="cli" label="AWS CLI">

```bash
export AWS_ACCESS_KEY_ID="YOUR_ACCESS_KEY"
export AWS_SECRET_ACCESS_KEY="YOUR_SECRET_KEY"
export AWS_DEFAULT_REGION="decentralized"

# Bucket names are shared by all accounts, so make yours unique
export BUCKET="${BUCKET:-my-first-bucket-$(date +%s)}"
aws s3 mb "s3://$BUCKET" --endpoint-url https://s3.hippius.com

echo "Hello from Hippius!" > hello.txt
aws s3 cp hello.txt "s3://$BUCKET/hello.txt" --endpoint-url https://s3.hippius.com
```

</TabItem>
</Tabs>

## Download and Verify

<Tabs>
<TabItem value="python" label="Python (minio)">

```python
response = client.get_object(bucket, "hello.txt")
print(response.read().decode())
response.close()
response.release_conn()
```

</TabItem>
<TabItem value="javascript" label="JavaScript (minio)">

```javascript
const stream = await client.getObject(bucket, "hello.txt");
let data = "";
for await (const chunk of stream) {
  data += chunk.toString();
}
console.log(data);
```

</TabItem>
<TabItem value="cli" label="AWS CLI">

```bash
aws s3 cp "s3://$BUCKET/hello.txt" - --endpoint-url https://s3.hippius.com
```

</TabItem>
</Tabs>

## Clean Up

Delete the test file and bucket. A bucket must be empty before it can be deleted. These commands use the `hippius` profile from step 1; without it, leave out `--profile hippius` and keep the key exports from above. If you ran the Python or JavaScript example without `$BUCKET`, first set `BUCKET` to the name it printed.

```bash
aws s3 rm "s3://$BUCKET/hello.txt" --profile hippius --endpoint-url https://s3.hippius.com
aws s3 rb "s3://$BUCKET" --profile hippius --endpoint-url https://s3.hippius.com
```

Revoke any token you no longer need. `list` shows each token's ID and kind (`master` or `sub`):

```bash
hippius s3 tokens list
hippius s3 tokens revoke --kind master TOKEN_ID --yes
```

If you no longer use the `hippius` AWS profile, delete its sections from `~/.aws/credentials` and `~/.aws/config`.

Revoking cannot be undone. Within a few minutes, every client that uses the token stops working.

## Next Steps

<Unordered>
  <li><a href="/storage/s3/advanced">Advanced Usage</a> — presigned URLs, public buckets, ACLs, sub-tokens, large files</li>
  <li><a href="/storage/s3/python">Python</a>, <a href="/storage/s3/javascript">JavaScript</a>, <a href="/storage/s3/aws-cli">AWS CLI</a>, <a href="/storage/s3/rclone">rclone</a></li>
  <li><a href="/storage/s3/compatibility">Compatibility matrix</a> — every supported S3 operation</li>
  <li><a href="/use/troubleshooting">Troubleshooting</a></li>
  <li><a href="https://hippius.com/pricing">Pricing</a></li>
</Unordered>
