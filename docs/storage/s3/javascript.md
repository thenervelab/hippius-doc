---
id: javascript
title: JavaScript / Node.js
sidebar_label: JavaScript
slug: /storage/s3/javascript
---

# JavaScript / Node.js

Use the [AWS SDK v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/) or the [MinIO SDK](https://github.com/minio/minio-js) to interact with Hippius Object Storage from Node.js or the browser.

Connection details: [Getting Started](/use/quickstart#connection-details). Presigned PUT, ACLs, public buckets, and sub-tokens: [Advanced Usage](/storage/s3/advanced).

Save the examples in `.mjs` files: they use `import` and top-level `await`. Bucket names are shared by all accounts, so replace `my-bucket` with a name of your own, or creating it fails with `BucketAlreadyExists`.

## AWS SDK v3

### Install

```bash
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
```

### Connect

```javascript
import { S3Client } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  endpoint: "https://s3.hippius.com",
  region: "decentralized",
  credentials: {
    accessKeyId: "YOUR_ACCESS_KEY",
    secretAccessKey: "YOUR_SECRET_KEY",
  },
  forcePathStyle: true,
});
```

### Create a bucket

```javascript
import { CreateBucketCommand } from "@aws-sdk/client-s3";

await s3.send(new CreateBucketCommand({ Bucket: "my-bucket" }));
```

### Upload a file

```javascript
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { readFileSync } from "fs";

// From disk (Node.js)
await s3.send(new PutObjectCommand({
  Bucket: "my-bucket",
  Key: "file.txt",
  Body: readFileSync("./file.txt"),
}));

// From string/buffer
await s3.send(new PutObjectCommand({
  Bucket: "my-bucket",
  Key: "hello.txt",
  Body: "Hello from Hippius!",
  ContentType: "text/plain",
}));
```

### Download a file

```javascript
import { GetObjectCommand } from "@aws-sdk/client-s3";

const response = await s3.send(new GetObjectCommand({
  Bucket: "my-bucket",
  Key: "hello.txt",
}));

// Read the stream
const text = await response.Body.transformToString();
console.log(text);
```

### List objects

```javascript
import { ListObjectsV2Command } from "@aws-sdk/client-s3";

const response = await s3.send(new ListObjectsV2Command({
  Bucket: "my-bucket",
}));

for (const obj of response.Contents ?? []) {
  console.log(obj.Key, obj.Size);
}
```

### Presigned URL

```javascript
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { GetObjectCommand } from "@aws-sdk/client-s3";

const url = await getSignedUrl(
  s3,
  new GetObjectCommand({ Bucket: "my-bucket", Key: "hello.txt" }),
  { expiresIn: 3600 }, // 1 hour
);
console.log(url);
```

---

## MinIO SDK (Node.js)

### Install

```bash
npm install minio
```

### Connect

```javascript
import { Client } from "minio";

const client = new Client({
  endPoint: "s3.hippius.com",
  port: 443,
  useSSL: true,
  accessKey: "YOUR_ACCESS_KEY",
  secretKey: "YOUR_SECRET_KEY",
  region: "decentralized",
});
```

### Create a bucket

```javascript
await client.makeBucket("my-bucket", "decentralized");
```

### Upload a file

```javascript
// From disk
await client.fPutObject("my-bucket", "file.txt", "./file.txt");

// From buffer
import { Readable } from "stream";

const buffer = Buffer.from("Hello from Hippius!");
await client.putObject(
  "my-bucket", "hello.txt",
  Readable.from(buffer), buffer.length,
  { "Content-Type": "text/plain" }
);
```

### Download a file

```javascript
// To disk
await client.fGetObject("my-bucket", "file.txt", "./downloaded.txt");
```

### Presigned URL

```javascript
const url = await client.presignedGetObject("my-bucket", "hello.txt", 3600);
console.log(url);
```

---

## Browser uploads with presigned URLs

For browser-side uploads, generate a presigned `PUT` URL on your server and use it client-side, with no credentials in the browser. Same pattern, with more sharing options, is in [Advanced Usage](/storage/s3/advanced#let-a-browser-upload-without-keys):

The browser sends a CORS preflight first, and it gets `403` until the bucket has a CORS rule. Set one once, with your site's origin:

```javascript
import { PutBucketCorsCommand } from "@aws-sdk/client-s3";

await s3.send(new PutBucketCorsCommand({
  Bucket: "my-bucket",
  CORSConfiguration: {
    CORSRules: [{
      AllowedOrigins: ["https://example.com"],
      AllowedMethods: ["PUT", "GET"],
      AllowedHeaders: ["*"],
    }],
  },
}));
```

**Server (Node.js):**

```javascript
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { PutObjectCommand } from "@aws-sdk/client-s3";

const uploadUrl = await getSignedUrl(
  s3,
  new PutObjectCommand({ Bucket: "my-bucket", Key: "user-upload.jpg" }),
  { expiresIn: 300 }, // 5 minutes
);
// Send uploadUrl to the browser
```

**Browser:**

```javascript
await fetch(uploadUrl, {
  method: "PUT",
  body: file, // File object from <input type="file">
  headers: { "Content-Type": file.type },
});
```

---

## Complete Working Example (Node.js + AWS SDK v3)

Save this script as `hippius-s3.mjs` and run it with your credentials. It creates a new bucket and deletes it at the end.

```javascript
import {
  S3Client,
  CreateBucketCommand,
  PutObjectCommand,
  ListObjectsV2Command,
  GetObjectCommand,
  DeleteObjectCommand,
  DeleteBucketCommand
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// 1. Connect to Hippius S3
const s3 = new S3Client({
  endpoint: "https://s3.hippius.com",
  region: "decentralized",
  credentials: {
    accessKeyId: "YOUR_ACCESS_KEY",
    secretAccessKey: "YOUR_SECRET_KEY",
  },
  forcePathStyle: true,
});

const bucketName = `hippius-demo-${Date.now()}`; // names are shared by all accounts
const fileKey = "greeting.txt";

async function main() {
  // 2. Create bucket
  console.log(`Creating bucket: ${bucketName}`);
  await s3.send(new CreateBucketCommand({ Bucket: bucketName }));

  // 3. Upload string
  console.log(`Uploading file: ${fileKey}`);
  await s3.send(new PutObjectCommand({
    Bucket: bucketName,
    Key: fileKey,
    Body: "Welcome to Hippius S3 Storage!",
    ContentType: "text/plain",
  }));

  // 4. List objects
  console.log("Listing objects:");
  const listRes = await s3.send(new ListObjectsV2Command({ Bucket: bucketName }));
  for (const obj of listRes.Contents || []) {
    console.log(` - ${obj.Key} (${obj.Size} bytes)`);
  }

  // 5. Download file
  console.log("Downloading file:");
  const getRes = await s3.send(new GetObjectCommand({ Bucket: bucketName, Key: fileKey }));
  const content = await getRes.Body.transformToString();
  console.log(` File content: ${content}`);

  // 6. Generate presigned URL
  console.log("Generating presigned URL:");
  const url = await getSignedUrl(
    s3,
    new GetObjectCommand({ Bucket: bucketName, Key: fileKey }),
    { expiresIn: 3600 }
  );
  console.log(` URL: ${url}`);

  // 7. Clean up (the URL above stops working)
  await s3.send(new DeleteObjectCommand({ Bucket: bucketName, Key: fileKey }));
  await s3.send(new DeleteBucketCommand({ Bucket: bucketName }));
}

main().catch(console.error);
```

Sharing, public buckets, ACLs, and large uploads: [Advanced Usage](/storage/s3/advanced).
