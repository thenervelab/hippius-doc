---
id: overview
title: Overview
sidebar_label: Overview
slug: /use/console/overview
description: What the console home page shows in Normal and Pro mode. Your latest uploads, your balance, storage per product, and shortcuts into Drive, Object Storage, Hub and Plans & Billing.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

The **Overview** is your console home page. Every time you sign in, this is where you land. It shows the plan behind each product, how full each one is, your balance, and your latest files, so you can see at a glance whether anything needs attention.

You can switch between **Normal** and **Pro** view at any time from [Settings](/use/console/settings).

Want to show someone what's on your screen? You can take a screenshot or record it with Hippius Drive. See [Screenshots and Recording](/use/captures).

<Screenshot src="/img/console/overview/overview.png" alt="Overview page in Pro view, with a plan for each product, the balance, and storage cards" dark raw />

## Normal View

Normal is the simpler view, built around your Drive: your latest uploads, your balance and how much storage you use.

The page is titled **Welcome to Hippius**. Its header has <BgStyledText>+ Top up</BgStyledText>, which opens [Plans & Billing](/use/console/billing), and three Drive buttons: <BgStyledText>New Folder</BgStyledText>, <BgStyledText>Upload Folder</BgStyledText> and <BgStyledText>Upload File</BgStyledText>. To save space they read **Folder**, **Folder** and **File**: the plus icon means new, the arrow means upload.

Three panels sit across the top of the page:

<Unordered>
  <li><strong>Recent Drive Uploads</strong>: your most recently uploaded files with their file type and upload time.</li>
  <li><strong>Account Balance</strong>: your current balance. Click the graph icon to expand the spending chart and see how your spending has changed over time.</li>
  <li><strong>Storage Usage (Drive + Object Storage)</strong>: how much you store in Drive and Object Storage together. Click the graph icon to expand your usage chart over time.</li>
</Unordered>

Below the panels, the **Drive** section shows all your Drive folders in a searchable table. Your total storage size and file count are shown at the top of the section.

<Screenshot src="/img/console/overview/normal.png" alt="Normal view with recent uploads, balance, storage usage and Drive folders" dark raw />

## Pro View

Pro view is for when you use more than one product. It puts everything on one page: what plan you're on for each product, how full your storage is, and what's in each one.
The picture at the top of this page shows it.

### Your plans

The top row shows your plan for Drive, Object Storage and Hub, plus your balance. When there's a better plan for you, for example because you're on a free plan or paying for Object Storage by the hour, you'll see an <BgStyledText>Upgrade</BgStyledText> button next to it. Click any product to open its plans, or <BgStyledText>+ Top up</BgStyledText> to add to your balance. [Plans & Billing](/use/console/billing) explains how plans and your balance fit together.

### How full your storage is

Drive and Object Storage each get a storage card showing how much you've stored against the size of your plan. The bar turns amber when you pass 80% and red at 95%, which is a good time to upgrade or tidy up. Object Storage on pay as you go has no limit, so its card just shows what you've used.

When moving to an Object Storage plan would save you money, the card tells you how much, for example **Save 22%**. See [Object Storage plans](/use/console/billing#s3-plans-and-pay-as-you-go).

:::warning No Drive plan means no uploads
Without a Drive plan you can't upload anything new. Your files stay readable. The Drive card says so and offers a plan. See [Drive plans](/use/console/billing#drive-plans).
:::

[Shared drives](/use/console/shared-drives) that someone else owns don't count towards your Drive storage. Their owner pays for them.

### What's in each product

Below the storage cards, your Drive folders and S3 buckets sit side by side, so you can jump into either or start an upload. The search bar above them searches everything at once, or just one product.

Hub and Virtual Machines get the last row: how much you've stored in Hub and how many repositories you have, and how many virtual machines you're running.

## Service Status Banners

When one of our products is degraded or undergoing maintenance, a banner appears at the top of that product's own page rather than across the whole console. Drive problems show on Drive, Object Storage problems on Object Storage, and so on, and the banner follows into that product's sub-pages.

This means the absence of a banner on a page is itself information: that product is fine, even if another one is not.

A banner can be dismissed once you have read it. It comes back if the situation changes.

Banners are about your own account's products. For the network as a whole, including planned maintenance, open the [status page](/use/status).

<Screenshot src="/img/console/overview/service-status-banner.png" alt="A service status banner on the Object Storage page" dark raw />

## Where to next

<Unordered>
  <li><a href="/use/drive/web">Drive web app</a>: your personal encrypted files now live at drive.hippius.com, in their own app.</li>
  <li><a href="/use/captures">Screenshots and Recording</a>: capture your screen and share it with a link.</li>
  <li><a href="/use/console/s3">Object Storage</a>: manage your S3 compatible buckets and access tokens.</li>
  <li><a href="/use/console/hub">Hub</a>: your container images and AI models.</li>
  <li><a href="/use/console/wallet">Wallet</a>: check your hAlpha balance, send and receive tokens.</li>
  <li><a href="/use/console/staking">Staking</a>: stake hAlpha to earn rewards, from the Wallet page.</li>
  <li><a href="/use/console/billing">Plans & Billing</a>: your plans, your balance, and how to top it up.</li>
  <li><a href="/use/console/referrals">Referrals</a>: invite people to Hippius and earn commission on what they spend.</li>
  <li><a href="/use/console/settings">Settings</a>: switch between Normal and Pro view.</li>
  <li><a href="/use/console/projects">Projects</a>: split your resources into projects, each billed to a billing account.</li>
</Unordered>
