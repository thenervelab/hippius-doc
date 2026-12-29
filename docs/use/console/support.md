---
id: support
title: Help & Support
sidebar_label: Help & Support
slug: /use/console/support
description: Open, follow and close support tickets from the Hippius Console, and where else to reach the team.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

The **Help & Support** page is your direct line to our team. If you hit a bug, have a billing question, or run into something the docs don't cover, open a ticket here. We'll reply inside the ticket and you'll see our messages the next time you load the page.

An agent with the account API token can open a ticket directly: `POST https://api.hippius.com/api/support/tickets/` with `subject`, `priority`, `category`, and `description`.

To get there, click the **?** in the top bar, then **Support**. The address is `console.hippius.com/dashboard/support`.

Is something down for everyone? Check the [status page](/use/console/status) before you write.

<Screenshot src="/img/console/support/overview.png" alt="The My Tickets page with a list of support tickets" dark raw />

## If you sign in with an access key {#access-key}

Tickets aren't available while you're signed in with a 12-word access key. The page says **Support tickets are not available with Access Key login** and shows the Apple, Google and GitHub buttons. Don't click them yet: a login that isn't linked to your account opens a different, empty account. Instead:

<Ordered>
  <li>Open <a href="/use/console/settings#sign-in-methods">Settings → Sign-in methods</a> and connect Google, GitHub or Apple. Sign out, sign in again with that login, and the Support page works. It's still the same account, with the same files and balance.</li>
  <li>Or ask on <a href="https://discord.hippius.com">Discord</a>. Never post your 12 words or a token there.</li>
</Ordered>

## Opening a Ticket

Click <BgStyledText>+ New Ticket</BgStyledText> in the top right corner to open the **Create a Ticket** dialog.

<Ordered>
  <li>Enter a clear, one line <strong>Ticket Subject</strong>, for example <em>"Upload stuck in processing after several minutes"</em>.</li>
  <li>Pick a <strong>Ticket Category</strong> from the dropdown (see the categories below).</li>
  <li>Pick a <strong>Ticket Severity</strong>: <strong>Low</strong> (minor issue, question, or feature request), <strong>Normal</strong> (affects you but you have a workaround), <strong>High</strong> (blocking: you can't use the platform), or <strong>Urgent</strong> (data loss or a security concern).</li>
  <li>Describe the problem in the <strong>Ticket Description</strong> field. Include what you were doing, what you expected to happen, what actually happened, any error text, and your browser, OS, and the approximate time.</li>
  <li>(Optional) Click <BgStyledText>Attach an Image</BgStyledText> to add a screenshot: PNG, JPEG, GIF or WebP, up to 1 MB. Larger photos are made smaller for you. Only images can be attached when you create a ticket.</li>
  <li>Click <BgStyledText>Submit Ticket</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/console/support/create-ticket.png" alt="The Create a Ticket dialog" dark raw />

### Ticket Categories

<Unordered>
  <li><strong>Drive</strong> and <strong>Shared drives</strong>: uploads, downloads, encryption, sync and sharing problems.</li>
  <li><strong>Object Storage</strong>: buckets, tokens and S3 client errors.</li>
  <li><strong>Hub</strong>: namespaces, pushes and pulls.</li>
  <li><strong>Credits & payments</strong> and <strong>Subscription</strong>: top ups, charges and plans.</li>
  <li><strong>Account & sign in</strong>: access to your account.</li>
  <li><strong>Feedback</strong> and <strong>Other</strong>: feature questions and anything else.</li>
</Unordered>

Older tickets may still show the previous categories, Account & billing, Storage and General.

The new ticket appears at the top of your tickets table in the **Open** state, and our team is notified immediately.

:::tip Be specific: it helps us help you faster
Include your browser and OS, the exact time the issue occurred, and a screenshot if you have one. The more context you give, the faster we can diagnose and fix the problem.
:::

## Your Tickets

All your tickets appear in the **My Tickets** table, with their subject, status, category, priority and creation date. Use **Search Tickets** above the table to find one. Open tickets are listed first. A ticket can be:

<Unordered>
  <li><strong>Open</strong>: newly created, waiting on our team.</li>
  <li><strong>In Progress</strong>: someone on our team is actively working on it.</li>
  <li><strong>Resolved</strong>: we consider it fixed. If it isn't, reply and the ticket reopens as <strong>Pending</strong>, back with our team.</li>
  <li><strong>Closed</strong>: done. A closed ticket takes no more replies.</li>
</Unordered>

Click any row to open the full ticket conversation.


## Reading and Replying to a Ticket

Clicking a ticket opens the **Ticket Messages** dialog, which shows the full conversation thread from oldest to newest. Your messages and team replies are styled differently so they're easy to tell apart. Attachments appear inline with download links.

To reply:

<Ordered>
  <li>Type your message in the <strong>Start typing</strong> field at the bottom.</li>
  <li>(Optional) Click the attachment icon to add files. They appear as chips above the input with an X to remove them. If one fails to upload, click <BgStyledText>Try again</BgStyledText> on it.</li>
  <li>Click the <BgStyledText>Send</BgStyledText> arrow.</li>
</Ordered>

Your reply is added to the thread and our team is notified.

You cannot reply on a closed ticket. The input field is disabled with a notice explaining this.

<Screenshot src="/img/console/support/messages.png" alt="A ticket's conversation with our team" dark raw />

## Closing a Ticket

If your issue is resolved, you can close the ticket yourself:

<Ordered>
  <li>From the tickets table, open the action menu on the row and click <BgStyledText>Close Ticket</BgStyledText>.</li>
  <li>Confirm in the <strong>Close Ticket</strong> dialog.</li>
</Ordered>


Closed tickets stay visible in the table. They cannot be reopened. If the same issue comes back, create a new ticket and reference the old one in the description.

## Other Ways to Reach Us

For quick questions, community discussion, or contributing to open source Hippius repos:

<Unordered>
  <li><strong><a href="https://discord.hippius.com">Discord</a></strong>: the fastest way to get a reply from a human.</li>
  <li><strong><a href="https://github.com/thenervelab">GitHub</a></strong>: bug reports and pull requests for Hippius open source projects.</li>
</Unordered>

## Where to next

<Unordered>
  <li><a href="/use/console/getting-started">Getting Started</a>: signing in and navigating the console.</li>
  <li><a href="/use/troubleshooting">Object Storage Troubleshooting</a>: common S3 client errors and self serve fixes.</li>
</Unordered>
