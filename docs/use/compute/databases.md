---
id: databases
title: Managed PostgreSQL
sidebar_label: Managed PostgreSQL
slug: /use/compute/databases
description: Run PostgreSQL 16, 17 or 18 on confidential VMs with Hippius. Choose a tier and size, store the one-time credentials, connect with TLS, publish it on a public hostname, and understand backups, restore and high-availability failover.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';

Hippius runs PostgreSQL for you on confidential VMs: you get a database and its credentials, and we run the machines, the backups and, on the high-availability tier, the failover. There is no shell on the machines. This page covers choosing a plan, storing the credentials you only see once, connecting, backups and restore.

Open it from the sidebar: **Confidential Computing** → **Databases**. Managed databases are part of [Hippius Compute](/use/compute).

## Plans and sizes

| Plan | Instances | Backups |
|---|---|---|
| **Starter** | 1 | Continuous backup and point-in-time restore. |
| **Production** | 1 | Continuous backup and point-in-time restore. |
| **High availability** | 3 | Continuous backup, and automatic failover to another instance if the leader fails. |

Today all three plans are backed up the same way, described in [Backups](#backups).

Every plan comes in six sizes. On High availability, each of the three instances gets the size you choose, and the price covers all three.

| Size | Usable storage | Max connections |
|---|---|---|
| **Small** | 30 GB | 102 |
| **Medium** | 60 GB | 204 |
| **Large** | 120 GB | 300 |
| **Extra large** | 240 GB | 300 |
| **2X large** | 480 GB | 300 |
| **4X large** | 960 GB | 300 |

The create form shows the vCPUs and memory of each size, with its price. Usable storage is what you can fill: a quarter of the volume is held back for write-ahead logs and maintenance. Max connections follows the instance's memory, and 3 of them are reserved for maintenance, so your applications can open 3 fewer.

You choose **PostgreSQL 18**, **17** or **16** at creation. 18 is the default. A database can't be resized in place or upgraded to a new major version. To get a bigger one, [restore it](#restore-a-database) into a larger size.

## Create a database

<Ordered>
  <li>Click <BgStyledText>New database</BgStyledText>.</li>
  <li><strong>Choose the engine</strong>: PostgreSQL 18, 17 or 16.</li>
  <li><strong>Choose a plan</strong>: Starter, Production or High availability.</li>
  <li><strong>Choose a size</strong>.</li>
  <li><strong>Name it</strong> (optional, up to 64 characters). If you leave it empty, a name is chosen for you.</li>
  <li><strong>Backups</strong>: nothing to set. The database backs itself up to a new bucket in your Hippius Object Storage account. If you don't have an Object Storage account yet, <a href="/use/console/s3">set one up first</a>, or the database runs without backups.</li>
  <li><strong>Your credentials</strong>: tick <strong>I understand: I will download and store the credentials when they are shown</strong>.</li>
  <li>Check the <strong>Summary</strong> and click <BgStyledText>Create database</BgStyledText>.</li>
</Ordered>

The quota and [24-hour balance](/use/compute/billing#the-24-hour-balance-requirement) checks apply. A High availability database counts as three instances for both. A new account has room for one database of up to 8 vCPU, so High availability on Large or above, and any database on 2X large or 4X large, needs [higher limits](/use/compute/billing#quotas).

## Store your credentials

Right after you click **Create database**, the console shows the database's credentials. **They are shown once and never again.** Store them before you leave the page.

Click <BgStyledText>Download all</BgStyledText> to save a zip file, `NAME-credentials.zip`, that contains:

| File | What it is |
|---|---|
| `.env` | The connection settings, ready to load in a shell: user, password, database name, TLS mode and the paths to the certificate files. |
| `credentials.json` | The same values as JSON, including the backup key. |
| `ca.crt` | The certificate authority that signed the server's certificate. Your client uses it to check it is talking to your database. |
| `client.crt`, `client.key` | A client certificate and its key. |

The user and the database are both named `app`. The `app` user can create databases and roles, but it isn't a superuser.

:::danger We can't recover or reset any of these
<Unordered>
  <li><strong>Password:</strong> there is no reset. If you lose it, you have to create a new database, or <a href="#restore-a-database">restore</a> into a new one, which comes with a new password.</li>
  <li><strong>Client certificate and CA:</strong> the certificate authority was destroyed after signing your certificate, so no new one can ever be issued, and the CA can't be downloaded again.</li>
  <li><strong>Backup key:</strong> without it, your backups can't be read outside Hippius, by anyone.</li>
</Unordered>
:::

The console only lets you continue once every item has been saved and you tick **I have stored these credentials somewhere safe**.

### From the command line

[`hippius`](/cli) creates a database too. Its answer is the one-time credentials, so it needs `--reveal` or `--credentials-dir`: `--secret-file` and `--credentials-dir` count as the reveal; `--reveal` alone prints the secret on stdout. `--credentials-dir` writes every credential to new private files (mode 0600) in a directory that exists, isn't writable by others and doesn't hold any of these names yet:

| File | What it is |
|---|---|
| `.env` | The libpq settings `PGUSER`, `PGPASSWORD`, `PGDATABASE`, `PGSSLMODE`, and `PGSSLROOTCERT`, `PGSSLCERT`, `PGSSLKEY` with absolute paths; `PGHOST` and `PGPORT` too when the answer has them. |
| `credentials.json` | The whole credentials object as the server answered it, the password and the backup key included. |
| `ca.crt` | The certificate authority. |
| `client.crt`, `client.key` | The client certificate and its key. |

What `hippius` prints on stdout then keeps only the user name, the database name, `shown_once`, and the paths of these files, so no secret reaches your terminal:

```bash
mkdir -m 700 ~/db-staging
hippius compute databases create --tier starter --size s --engine-version 17 \
  --name staging --yes --credentials-dir ~/db-staging
hippius compute databases get DATABASE_ID     # until it is running: the host and port
```

Run it with `--dry-run` in place of `--yes` first. Keep the directory: it is the only copy. Once the database is running, connect with libpq, adding the host when `.env` doesn't set it:

```bash
cd ~/db-staging
set -a; . ./.env; set +a
psql "host=PRIVATE_ADDRESS port=5432"
```

In a connection URL (`postgresql://app:PASSWORD@host:5432/app?...`), percent-encode the password first: it can hold characters such as `@`, `/` or `#` that break a URL.

## Connect from your private network

A new database is only reachable on your private network, on port 5432, for example from one of your [VMs](/use/virtual-machines). Its page shows the private address. Connections must use TLS and the password.

Copy your credentials zip to the VM, then:

```bash
unzip NAME-credentials.zip -d NAME-credentials
cd NAME-credentials
chmod 600 client.key
set -a; . ./.env; set +a
psql "host=PRIVATE_ADDRESS sslmode=verify-ca"
```

Replace `PRIVATE_ADDRESS` with the address on the database's page. The `.env` file sets the user, password, database name and certificate paths.

:::note Why verify-ca on the private network
The server's certificate names the database's public hostname (see the next section), not its private address, so `sslmode=verify-full` fails when you connect by private address. `verify-ca` still checks that the server's certificate was signed by your database's own CA, which signed only your server's certificate and your client certificate. If you prefer `verify-full`, connect with `host=PUBLIC_HOSTNAME hostaddr=PRIVATE_ADDRESS`, using the hostname the **Public edge** panel shows once the database is exposed.
:::

Clients that don't use libpq take the same settings: host, port `5432`, database `app`, user `app`, the password, TLS required, and `ca.crt` as the trusted CA.

## Expose a database on a public hostname

To reach the database from outside your private network, publish it:

<Ordered>
  <li>On the database's page, find the <strong>Public edge</strong> panel.</li>
  <li>Click <BgStyledText>Expose</BgStyledText>. The panel shows a hostname like <code>db-1a2b3c4d.hpcr.io</code>, on port 5432.</li>
</Ordered>

The edge doesn't decrypt anything: it reads the server name from the start of the TLS connection and passes the encrypted traffic through to your database. The server's certificate already names this hostname, so `sslmode=verify-full` works.

Your client has to open TLS directly, which needs **PostgreSQL 17 or newer client libraries** and `sslnegotiation=direct`:

```bash
unzip NAME-credentials.zip -d NAME-credentials
cd NAME-credentials
chmod 600 client.key
set -a; . ./.env; set +a
psql "host=db-1a2b3c4d.hpcr.io port=5432 sslnegotiation=direct"
```

The `.env` file already sets `sslmode=verify-full`, the CA, the user, the password and the database. Older clients are dropped with **server closed the connection unexpectedly**.

Ubuntu 24.04 and Debian 12 ship psql 16, which is too old for the edge. Install a newer client from the PostgreSQL project's own repository, then check `psql --version`:

```bash
sudo apt install -y postgresql-common
sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y
sudo apt install -y postgresql-client-17
```

From one of your own VMs, the private address above needs no edge and works with any client.

:::warning An exposed database is reachable from the whole internet
There is no address allow list on the public edge. The password and TLS protect the database, so use a strong password store and unexpose the database when you no longer need it.
:::

From the command line: `hippius compute databases exposure create DATABASE_ID --yes`, and `hippius compute databases exposure delete DATABASE_ID --yes` to close it.

To close it, click <BgStyledText>Unexpose</BgStyledText> and confirm. Clients connected through the hostname lose access immediately. Clients on your private network are not affected.

## Reach it from your laptop or CI

A database has no address allow list, so there are two ways in from outside your private network:

<Unordered>
  <li><strong>Through one of your VMs.</strong> Forward a local port over SSH to a VM on the same private network, then connect to <code>localhost</code> with <code>sslmode=verify-ca</code>: <code>ssh -N -L 5432:PRIVATE_ADDRESS:5432 ubuntu@VM_PUBLIC_IP</code>. Nothing is exposed to the internet.</li>
  <li><strong>Through the public edge.</strong> <a href="#expose-a-database-on-a-public-hostname">Expose</a> the database and connect to its hostname from anywhere, with a PostgreSQL 17 or newer client and <code>sslnegotiation=direct</code>. Anyone can then reach the port, and only TLS and the password protect it.</li>
</Unordered>

[Hippius runners](/use/compute/runners) never join your private network, so a workflow on them uses the public edge, or a VM as above.

## Backups

Backups go to a bucket the database creates in your own Hippius Object Storage account, named `hippius-db-ID-backups`. They are encrypted before they leave the database, with the backup key from your credentials.

<Unordered>
  <li>A full backup every night, starting between 03:00 and 03:30 (UTC).</li>
  <li>A differential backup around 09:00, 15:00 and 21:00 (UTC), so roughly one backup every six hours. Each run starts within 15 minutes of its time.</li>
  <li>Write-ahead logs archived continuously, at least once a minute, for point-in-time restore.</li>
  <li>The last 7 full backups are kept, and older ones are removed automatically.</li>
</Unordered>

The first full backup runs right after the database is created. The database page's **Backups** panel shows the last full and differential backups, the repository size, and how far the write-ahead log is archived.

Backups are billed as Object Storage in your account, at your Object Storage price. The bucket is managed by the database, so you can't delete it from the console while the database exists.

## Restore a database

A restore creates a **new database** from the backups of an existing one. The original keeps running and is never written to. You can restore to the latest point in the backups, or to a point in time, and pick a larger size to scale up.

<Ordered>
  <li>On the database's page, in the <strong>Backups</strong> panel, click <BgStyledText>Restore / Scale Up</BgStyledText>.</li>
  <li><strong>Recovery point</strong>: <strong>Latest available WAL</strong>, or <strong>Specific point in time (UTC)</strong>.</li>
  <li><strong>Target plan</strong>: Production or Starter.</li>
  <li><strong>Target size</strong>: the current size or a larger one, up to 960 GB. Smaller sizes are disabled, so the data always fits.</li>
  <li><strong>New instance name</strong> (optional), then click <BgStyledText>Restore instance</BgStyledText>.</li>
</Ordered>

The new database's credentials are then shown once, as after a create: [store them](#store-your-credentials) before you leave the page.

From the command line, use [`hippius`](/cli), whose answer is the new database's one-time credentials. `--credentials-dir` writes them to the same five private files as [a create](#from-the-command-line) (`.env`, `credentials.json`, `ca.crt`, `client.crt`, `client.key`), and stdout names the files:

```bash
mkdir -m 700 ~/db-restored
hippius compute databases restore DATABASE_ID --target-time 2026-10-05T09:30:00Z \
  --yes --credentials-dir ~/db-restored
hippius compute databases get NEW_DATABASE_ID
```

With `hippius` 0.33.0 or later, `--size` (`s`, `m`, `l`, `xl`, `2xl` or `4xl`), `--tier` (`production` or `starter`) and `--name` choose the new database's size, plan and name, for example to scale up:

```bash
mkdir -m 700 ~/db-bigger
hippius compute databases restore DATABASE_ID --tier production --size 2xl \
  --name staging-2xl --yes --credentials-dir ~/db-bigger
```

Without them, the new database keeps the source's size and plan (Production for a High availability source) and is named after the source with `-restore` added.

Or call the API, with your account's API token from [Settings](/use/console/settings):

```bash
curl -X POST https://api.hippius.com/api/databases/DATABASE_ID/restore/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"target_time": "2026-10-05T09:30:00Z"}' \
  -o restored-credentials.json
```

`DATABASE_ID` is the number after `id=` in the address of the database's page. Leave out `target_time` to restore to the latest point. You can also pass `"name"`, `"size"` (`s`, `m`, `l`, `xl`, `2xl` or `4xl`) and `"tier"` (`production` or `starter`). The new database has the same PostgreSQL version, and its own new credentials and backup repository.

:::danger The response holds the new database's one-time credentials
Save the response, as the command above does with `-o`, and store it like any other credentials. It is the only copy of the new password, certificates and backup key.
:::

A restore can take a while for a big database. A restore is always a single instance: the backups of a High availability database restore into a standalone Production (or Starter) database, and the cluster keeps running untouched. A database that has been deleted can't be restored this way.

## High availability and failover

A High availability database runs on three instances. One is the leader and takes the writes. The other two replicate from it. If the leader fails, one of the replicas is promoted automatically, typically within about 2 minutes. Backups continue from the new leader, and when the old leader comes back, it rejoins as a replica.

What your application sees:

<Unordered>
  <li>Open connections drop. Your application has to reconnect, so make sure it retries.</li>
  <li>Replication is asynchronous, so the last transactions committed on the old leader before it failed can be lost.</li>
  <li>The <strong>public hostname stays the same</strong> and moves to the new leader.</li>
  <li>The <strong>private address changes</strong> to the new leader's. The database's page always shows the current one.</li>
</Unordered>

The **Cluster** panel shows each instance, its role and how far behind it is. The status turns **Degraded** when an instance falls behind, goes silent, or there is no leader.

## Restart and delete

**Restart** restarts PostgreSQL. Open connections are closed; the data is untouched. On High availability, only the leader is restarted, without a failover. The restart begins within a minute.

**Delete** destroys the instances and their data. This can't be undone. If the backup bucket holds backups, it is **kept** in your Object Storage account, and billed as Object Storage, so that you can still read your data with your backup key.

:::danger Before you delete
<Unordered>
  <li><strong>Take a dump first.</strong> A deleted database can't be restored, from the console or with `hippius`. Run <code>pg_dump -Fc -f staging.dump "host=... dbname=app user=app ..."</code> and check the file before you delete.</li>
  <li><strong>What stays behind.</strong> The backup bucket <code>hippius-db-ID-backups</code> and the S3 sub-token <code>db-ID-backup-writer</code> that wrote to it are kept, and the bucket is billed as S3 storage. When you no longer need them, empty the bucket with an S3 client, delete it with <code>hippius s3 buckets delete hippius-db-ID-backups --yes</code>, and revoke the token with <code>hippius s3 tokens revoke --kind sub TOKEN_ID --yes</code> (its id is in <code>hippius s3 tokens list</code>).</li>
</Unordered>
:::

From the command line: `hippius compute databases restart DATABASE_ID --yes` and `hippius compute databases delete DATABASE_ID --yes`.

## Billing

A database is billed for the VMs it runs on, per second at their hourly price, plus a management fee of 25% of that VM price: one instance on Starter and Production, three on High availability. The smallest database, Starter on Small, is $32 + $8 = $40 a month; High availability on Small is $96 + $24 = $120 a month. The create form shows the VMs, the fee and the total. Backups are billed as Object Storage in your account, at your Object Storage price. See [Management fees](/use/compute/billing#management-fees) and the [live price list](https://console.hippius.com/dashboard/billing/compute#prices).

If your compute usage stays unpaid, see [If your balance runs out](/use/compute/billing#if-your-balance-runs-out).
