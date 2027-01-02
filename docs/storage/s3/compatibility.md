---
id: compatibility
title: S3 Compatibility Matrix
sidebar_label: S3 Compatibility
slug: /storage/s3/compatibility
---

import Unordered from '@site/src/components/Unordered';

# S3 Compatibility Matrix

Hippius Object Storage is S3-compatible with a focused feature set. If you already have S3 code, you only need to change three things: **endpoint URL**, **region**, and **credentials**. Everything else stays the same.

This page lists every S3 API operation and whether we support it.

## Connection Parameters

| Parameter | Value |
|-----------|-------|
| **Endpoint** | `https://s3.hippius.com` |
| **Region** | `decentralized` |
| **Signature** | AWS Signature V4 |
| **Addressing** | Path-style (`s3.hippius.com/bucket/key`) |

Same values as the [Object Storage Quickstart](/use/quickstart#connection-details). Always use `https://s3.hippius.com`.

## Bucket Operations

| Operation | Status | Notes |
|-----------|--------|-------|
| `CreateBucket` | ✅ Supported | |
| `DeleteBucket` | ✅ Supported | Must be empty |
| `HeadBucket` | ✅ Supported | |
| `ListBuckets` | ✅ Supported | |
| `GetBucketLocation` | ✅ Supported | Returns an empty `LocationConstraint`, which in S3 means `us-east-1`. Clients still sign with region `decentralized` |
| `PutBucketAcl` | ✅ Supported | `private`, `public-read`, `public-read-write`, `authenticated-read`. Needs ACLs enabled (Object Ownership not `BucketOwnerEnforced`). A public ACL needs `BlockPublicAcls` off (else `403`) and `IgnorePublicAcls` off (else ignored) |
| `GetBucketAcl` | ✅ Supported | |
| `PutBucketPolicy` | ✅ Supported | AWS policy language, up to 20 KB. A public policy needs `BlockPublicPolicy` off (else `403 AccessDenied`) and `RestrictPublicBuckets` off (else anonymous reads are refused) |
| `GetBucketPolicy` | ✅ Supported | `404 NoSuchBucketPolicy` when none is stored |
| `DeleteBucketPolicy` | ✅ Supported | |
| `GetBucketPolicyStatus` | ✅ Supported | |
| `PutPublicAccessBlock` | ✅ Supported | All four flags are on for new buckets |
| `GetPublicAccessBlock` | ✅ Supported | |
| `DeletePublicAccessBlock` | ✅ Supported | |
| `PutBucketOwnershipControls` | ✅ Supported | New buckets are `BucketOwnerEnforced` (ACLs disabled) |
| `GetBucketOwnershipControls` | ✅ Supported | |
| `DeleteBucketOwnershipControls` | ✅ Supported | |
| `PutBucketTagging` | ✅ Supported | |
| `GetBucketTagging` | ✅ Supported | |
| `DeleteBucketTagging` | ✅ Supported | |
| `PutBucketLifecycleConfiguration` | ✅ Supported | Expiration rules are applied by a background job, so deletion is not immediate. There is one storage class, so transitions move nothing |
| `GetBucketLifecycleConfiguration` | ✅ Supported | |
| `DeleteBucketLifecycle` | ✅ Supported | |
| `PutBucketVersioning` | ✅ Supported | `Enabled` and `Suspended` |
| `GetBucketVersioning` | ✅ Supported | Omits `Status` when versioning was never enabled |
| `PutObjectLockConfiguration` | ✅ Supported | Bucket default retention, `Days` or `Years`. Requires versioning — see [Object Lock](/storage/s3/object-lock) |
| `GetObjectLockConfiguration` | ✅ Supported | `404 ObjectLockConfigurationNotFoundError` when unset |
| `PutBucketCors` | ✅ Supported | Per bucket. Enforced on CORS preflight requests. A preflight gets 403 until the bucket has CORS rules |
| `GetBucketCors`, `DeleteBucketCors` | ✅ Supported | |
| `PutBucketEncryption`, `GetBucketEncryption` | ✅ Supported | Objects are encrypted at rest (`AES256`) without any setting |
| `PutBucketNotificationConfiguration` | ⚠️ Partial | AWS SNS, SQS and Lambda destinations are refused with `400 InvalidArgument`. Event delivery is not covered by these docs |
| `PutBucketReplication` | ⚠️ Not covered | Needs versioning and a replication role. Data is replicated by the network without it |
| `PutBucketLogging`, `GetBucketLogging` | ⚠️ Partial | The configuration is stored. Log delivery is not covered by these docs |
| `PutBucketWebsite` | ❌ Not supported | `501 NotImplemented` |

## Object Operations

| Operation | Status | Notes |
|-----------|--------|-------|
| `PutObject` | ✅ Supported | Up to ~5 TiB via multipart |
| `GetObject` | ✅ Supported | [Range requests](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GettingObjectsUsingAPIs.html) supported (video streaming) |
| `HeadObject` | ✅ Supported | |
| `DeleteObject` | ✅ Supported | |
| `DeleteObjects` | ✅ Supported | Bulk delete |
| `CopyObject` | ✅ Supported | |
| `GetObjectAttributes` | ✅ Supported | |
| `ListObjectsV2` | ✅ Supported | Pagination, prefix, delimiter |
| `ListObjects` | ✅ Supported | V1 — prefer `ListObjectsV2` |
| `PutObjectAcl` | ✅ Supported | Per-object ACLs. Same prerequisites as `PutBucketAcl` |
| `GetObjectAcl` | ✅ Supported | |
| `PutObjectTagging` | ✅ Supported | |
| `GetObjectTagging` | ✅ Supported | |
| `DeleteObjectTagging` | ✅ Supported | |
| `ListObjectVersions` | ✅ Supported | Versions and delete markers; prefix, delimiter, paging |
| `PutObjectRetention` | ✅ Supported | Per version. Extend allowed, shorten refused — see [Object Lock](/storage/s3/object-lock) |
| `GetObjectRetention` | ✅ Supported | |
| `PutObjectLegalHold` | ✅ Supported | Indefinite lock, independent of retention |
| `GetObjectLegalHold` | ✅ Supported | |
| `SelectObjectContent` | ❌ Not supported | S3 Select |
| `PostObject` | ✅ Supported | Browser form uploads with a presigned POST policy |

## Versioning and Object Lock

Both are supported. Object Lock gives you write-once-read-many (WORM) retention with `GOVERNANCE` and `COMPLIANCE` modes, legal holds, and bucket-wide default retention — enforced below the API, so a locked version cannot be permanently deleted by anyone until it expires.

| Capability | Status | Notes |
|------------|--------|-------|
| Bucket versioning | ✅ Supported | `Enabled` and `Suspended`. A bucket with Object Lock cannot be suspended |
| Object Lock — `GOVERNANCE` | ✅ Supported | Bucket owner can bypass with an explicit header |
| Object Lock — `COMPLIANCE` | ✅ Supported | Cannot be shortened, cleared, or bypassed by anyone |
| Legal holds | ✅ Supported | Indefinite; independent of retention |
| Bucket default retention | ✅ Supported | `Days` or `Years`; applies to PUT, multipart and copy |
| Enable Object Lock on an existing bucket | ✅ Supported | Requires versioning first; no `x-amz-bucket-object-lock-token` needed |
| Lock headers on `CompleteMultipartUpload` | ❌ Not supported | Ignored without an error. Set them on `CreateMultipartUpload` instead |
| Lock headers on `GetObject` responses | ✅ Supported | Also on `HeadObject` |
| Lock fields in a `POST Object` form | ❌ Not supported | Ignored without an error. Use a presigned `PutObject` |
| S3 Batch Operations | ❌ Not supported | Apply locks per object |
| Replicating lock state | ❌ Not supported | Set the lock on the destination |

**→ Full guide with examples: [Object Lock (WORM)](/storage/s3/object-lock)**

## Multipart Upload

| Operation | Status | Notes |
|-----------|--------|-------|
| `CreateMultipartUpload` | ✅ Supported | Accepts `x-amz-object-lock-*` headers |
| `UploadPart` | ✅ Supported | Up to 512 MiB per part, part numbers 1 to 10,000 |
| `UploadPartCopy` | ✅ Supported | Cross-bucket. A copied range is at most 512 MiB |
| `CompleteMultipartUpload` | ✅ Supported | |
| `AbortMultipartUpload` | ✅ Supported | |
| `ListMultipartUploads` | ✅ Supported | |
| `ListParts` | ✅ Supported | |

## Presigned URLs

| Operation | Status | Notes |
|-----------|--------|-------|
| Presigned GET | ✅ Supported | Max expiry: 7 days |
| Presigned PUT | ✅ Supported | Max expiry: 7 days |
| Presigned DELETE | ✅ Supported | |

## What's Different

Hippius Object Storage is S3-compatible but not a clone of any other provider. Here's what to keep in mind:

<Unordered>
  <li><strong>Path-style only.</strong> Virtual-hosted style (<code>bucket.s3.hippius.com</code>) is not supported. Always use <code>forcePathStyle: true</code> or <code>addressing_style: "path"</code>.</li>
  <li><strong>Single region.</strong> There's no multi-region setup. The region is always <code>decentralized</code>.</li>
  <li><strong>HTML is sandboxed.</strong> HTML and SVG objects are served with <code>Content-Security-Policy: sandbox</code>, so their scripts do not run. There is no static website mode (index or error documents).</li>
  <li><strong>Object Lock bypass is owner-only.</strong> Standard S3 gates <code>BypassGovernanceRetention</code> on IAM; Hippius has no IAM, so the bucket owner is the only identity that can bypass a GOVERNANCE retention.</li>
  <li><strong>No S3 Select.</strong> You can't query inside objects. Download the object and process it locally.</li>
  <li><strong>No SNS, SQS or Lambda events.</strong> Those notification destinations are refused.</li>
  <li><strong>One storage class.</strong> Lifecycle rules can expire objects, but there is nothing to transition them to.</li>
  <li><strong>New buckets block public access.</strong> As on AWS, a new bucket has Block Public Access on and ACLs disabled, so a public policy returns <code>403 AccessDenied</code> and an ACL returns <code>400 AccessControlListNotSupported</code> until you change those settings. See <a href="/storage/s3/advanced#make-a-bucket-or-object-public">Make a bucket or object public</a>.</li>
  <li><strong>Replication is automatic.</strong> The Hippius network handles data replication across miners. You don't need to configure cross-region replication.</li>
</Unordered>

## Tested Clients

These S3 clients are tested and confirmed to work with Hippius Object Storage:

| Client | Language | Guide |
|--------|----------|-------|
| boto3 | Python | [Python guide](/storage/s3/python) |
| minio-py | Python | [Python guide](/storage/s3/python) |
| @aws-sdk/client-s3 | JavaScript | [JavaScript guide](/storage/s3/javascript) |
| minio-js | JavaScript | [JavaScript guide](/storage/s3/javascript) |
| AWS CLI | CLI | [AWS CLI guide](/storage/s3/aws-cli) |
| rclone | CLI | [rclone guide](/storage/s3/rclone) |

## Further Reading

<Unordered>
  <li><a href="/use/quickstart">Object Storage Quickstart</a>: first upload</li>
  <li><a href="/storage/s3/advanced">Advanced Usage</a> — presigned URLs, ACLs, public buckets, sub-tokens</li>
  <li><a href="/storage/s3/object-lock">Object Lock (WORM)</a> — retention and legal holds</li>
  <li><a href="https://s3.hippius.com/veggies/s3/benchmark.html">Hippius Object Storage Benchmarks</a> — live performance benchmarks</li>
  <li><a href="https://docs.aws.amazon.com/AmazonS3/latest/API/Welcome.html">S3 API reference</a> — any operation marked "Supported" above works identically</li>
  <li><a href="https://github.com/thenervelab/hippius-s3">hippius-s3 on GitHub</a> — report issues or request features</li>
  <li><a href="https://docs.hippius.com/llms.txt">llms.txt</a> — machine-readable docs for AI agents</li>
</Unordered>
