---
id: troubleshooting
title: Troubleshooting Object Storage
sidebar_label: Troubleshooting
slug: /use/troubleshooting
---

import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';

# Troubleshooting Object Storage

If you encounter issues while using Hippius Object Storage, check this guide for common errors and their solutions.

## Authentication errors

If you receive an `InvalidAccessKeyId`, `SignatureDoesNotMatch`, or `AccessDenied` error during initial connection:

<Unordered>
  <li><strong>Check key format:</strong> your Access Key ID must start with <code>hip_</code>.</li>
  <li><strong>Verify secrets:</strong> ensure there are no leading or trailing spaces in your Secret Access Key.</li>
  <li><strong><code>InvalidAccessKeyId</code>:</strong> the key does not exist, was revoked, or has expired. Check with <code>hippius s3 tokens list</code> or in the <a href="https://console.hippius.com">Hippius Console</a>.</li>
  <li><strong><code>SignatureDoesNotMatch</code>:</strong> the Secret Access Key does not belong to that Access Key ID.</li>
</Unordered>

## Upload fails

If an upload fails to start or gets interrupted:

<Unordered>
  <li><strong>Empty balance:</strong> your account balance must cover what you store. Check <BgStyledText>Billing</BgStyledText> in the console.</li>
  <li><strong><code>BucketAlreadyExists</code>:</strong> bucket names are shared by all accounts, and someone else has this one. Pick another. <code>hippius s3 buckets create</code> reports it as <code>Bucket already exists</code>, also for a bucket you own.</li>
  <li><strong>Invalid bucket name:</strong> names must be 3–63 characters of lowercase letters, numbers, dots and hyphens, start and end with a letter or number, and must not look like an IP address.</li>
  <li><strong>File size:</strong> use multipart uploads for files larger than 5 GB. The console itself caps uploads at 100 MB — use a client for anything larger. See <a href="/storage/s3/advanced#upload-large-files">Upload large files</a>.</li>
  <li><strong>AccessControlListNotSupported:</strong> new buckets have ACLs disabled, as on AWS, so an upload that sets an ACL (such as <code>--acl public-read</code> or <code>--acl private</code>) returns <strong>400</strong>, and so does <code>put-object-acl</code> or <code>put-bucket-acl</code>. Upload without the ACL, or see <a href="/storage/s3/advanced#make-a-bucket-or-object-public">Make a bucket or object public</a>.</li>
</Unordered>

## Access denied

If you can connect but cannot read or write objects:

<Unordered>
  <li><strong>Sub-token permissions:</strong> confirm the token is Object Read Only or Object Read &amp; Write, matching the operation you are trying. A token scoped to one bucket cannot list your buckets or create one.</li>
  <li><strong>rclone upload fails on <code>CreateBucket</code>:</strong> with a sub-token, add <code>no_check_bucket = true</code> to the <a href="/storage/s3/rclone#configuration">rclone remote</a>.</li>
  <li><strong><code>One or more buckets not found</code> when creating a sub-token:</strong> a bucket made with an S3 client can take a few minutes to reach the token API. Wait and retry.</li>
  <li><strong>Account read only or suspended:</strong> on pay as you go, an unpaid balance turns Object Storage read only after 7 days and suspends it after 14. Top up in <BgStyledText>Billing</BgStyledText>. See <a href="/use/console/billing#s3-plans-and-pay-as-you-go">Object Storage plans and pay as you go</a>.</li>
  <li><strong>Bucket scope:</strong> confirm the sub-token was granted access to this specific bucket. See <a href="/storage/s3/advanced#give-an-app-scoped-credentials">Give an app scoped credentials</a>.</li>
  <li><strong>Making a bucket public:</strong> a public bucket policy returns <strong>AccessDenied</strong>, even with a master key, while the bucket's Block Public Access is on, and new buckets start with it on. See <a href="/storage/s3/advanced#make-a-bucket-or-object-public">Make a bucket or object public</a>.</li>
</Unordered>

## Slow uploads

If transfer speeds are lower than expected:

<Unordered>
  <li><strong>Multipart uploads:</strong> for large files, make sure the client is using multipart. SDKs usually do this automatically; some tools need it turned on.</li>
  <li><strong>Parallel transfers:</strong> increase concurrent connections. In rclone, use <code>--transfers 8</code> and <code>--s3-upload-concurrency 8</code>.</li>
</Unordered>

:::tip
For rclone, combining `--transfers 8 --s3-upload-concurrency 8 --progress` gives you fast parallel uploads with real-time feedback.
:::

## Endpoint errors

If your client talks to the default S3 endpoint instead of Hippius, or reports a DNS error:

<Unordered>
  <li><strong>Missing endpoint URL:</strong> set the endpoint to <code>https://s3.hippius.com</code>. In the AWS CLI that is the <code>--endpoint-url</code> flag.</li>
  <li><strong>Wrong region:</strong> set the region to <code>decentralized</code>.</li>
  <li><strong>Addressing style:</strong> use <strong>path-style</strong> addressing (<code>forcePathStyle: true</code> or equivalent). Virtual-hosted style is not supported.</li>
</Unordered>

Connection details are in the [Object Storage Quickstart](/use/quickstart#connection-details).

## Deleting a bucket and all its contents

To remove a bucket along with everything inside it, use the `--force` flag. It empties the bucket first, then deletes it:

```bash
aws s3 rb s3://my-bucket --force \
  --endpoint-url https://s3.hippius.com
```

If versioning was ever enabled on the bucket, `--force` removes the current objects but not old versions, and ends with `BucketNotEmpty`. Delete the versions and delete markers, then the bucket:

```bash
aws s3api list-object-versions --bucket my-bucket --output text \
  --query '[Versions,DeleteMarkers][].[Key,VersionId]' \
  --endpoint-url https://s3.hippius.com |
while IFS="$(printf '\t')" read -r key id; do
  [ "$key" = None ] || aws s3api delete-object --bucket my-bucket --key "$key" \
    --version-id "$id" --endpoint-url https://s3.hippius.com
done

aws s3 rb s3://my-bucket --endpoint-url https://s3.hippius.com
```

A bucket with Object Lock keeps its locked versions: see [Object Lock](/storage/s3/object-lock#clean-up).

## Getting help

Still stuck?

<Unordered>
  <li>Join the discussion on our <a href="https://discord.hippius.com">Discord server</a>.</li>
  <li>See <a href="/use/help-support">Help &amp; Support</a> for more resources.</li>
</Unordered>
