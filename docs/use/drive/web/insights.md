---
id: insights
title: Link insights
sidebar_label: Link insights
slug: /use/drive/web/insights
description: See who opened a share link from Hippius Drive on the web (drive.hippius.com), how long they spent and how far they read or watched, export the numbers as CSV, check NDA acceptances, change the link's settings and get emails when links are opened.
---

import Screenshot from '@site/src/components/Screenshot';

You sent a proposal. Did they open it, did they read past page two, did they come back? A link's insights page answers that. It shows views, who viewed, how far people got, comments and reactions, and it's where you change the link's settings.

## Before you start {#before-you-start}

- You're signed in at [drive.hippius.com](https://drive.hippius.com). Names, emails and comments are end-to-end encrypted with the link's key, so unlock your Drive with your unlock password {/* link-todo: /use/drive/web/unlock-password */} to read them.
- Insights need a paid Drive plan (Starter or higher) to count views and show who viewed. On the Free plan the **Insights** switch starts off and can't be turned on. A link that still counts views shows its totals, and the rest is a blurred sample.
- The link counts views only while its **Insights** switch is on. On a paid plan it starts on for PDF, Word and PowerPoint files, screenshots, recordings and folder links. See [Count views, comments and reactions](/use/drive/web/share-links#views-comments-and-reactions).

## Open a link's insights {#open-insights}

Use any of these:

- In **Shared**, tab **Shared links**, press **Insights** on the link's row, or choose **View insights** from its menu.
- In **My Drive**, choose **View insights** from a shared file's menu.
- In the share dialog of a file that already has a link, press **View insights**.

A file link opens its own page, with **Shared links** at the top to go back. A folder link opens a panel on the right instead (see [Insights for folder links](#folder-links)).

<Screenshot src="/img/drive-web/sharing/insights-page.png" alt="The insights page for a shared PDF: Export CSV, Link settings and Copy link buttons, totals for views, unique viewers, read time and comments, a How far people got chart, Time per page, and the comments" dark raw />

## Read the numbers {#numbers}

The top of the page shows **Views**, **Unique viewers**, **Watch time** (for a video) or **Read time** (for a document), and **Comments**.

Below that:

- **How far people got.** For a video, where people stopped watching. For a PDF, Word document or PowerPoint presentation that people read in the browser, **Where people stopped** (how many viewers reached each page) and **Time per page**, so you can tell whether they reached the pricing on page 9. Pages are counted while people read on the share page, not in a copy they download.
- **Viewers.** Everyone who opened the link, with their last visit, number of visits, time spent and how much they saw. Sort by **Last visit**, **Visits**, **Time spent**, **Seen** or **Engaged first**. A viewer is marked Engaged when they saw at least 80% of the pages (or of the video), or came back for a second visit. A check mark means the viewer confirmed their email with a code; an **NDA** mark means they accepted the link's NDA. Open a viewer to see each visit and their time on each page.
- **People.** On a file with [links per person](/use/drive/web/share-links#links-per-person), who opened their own link. You can revoke one person's link here.
- **Comments** and reaction totals. See [Comments](#comments).

**How we count views**, inside **Link settings**, explains each number.

## Change the link's settings {#link-settings}

Press **Link settings** at the top of the page. It holds the **Insights**, **Comments** and **Reactions** switches and the link's rules (Ask for email, Allow list, NDA, Watermark, Download, Expiry, Password), described on [Control what people can do](/use/drive/web/share-links#control-what-people-can-do). Every change applies as you make it. Press **Done** to close.

To end the link, press **Revoke Link** at the bottom of Link settings, then **Revoke** in "Revoke this link?". Anyone with the link loses access right away. Your file stays in your drive.

To copy the link, press **Copy link** at the top of the page. If it reads **Unlock to copy**, enter your unlock password first.

## Comments {#comments}

When a link has **Comments** on, people who open it can comment and reply, and type `@` to mention you. They need a Hippius account to post. On the page you can sort comments by **Newest** or **Oldest**, and **Mentions you** shows only the ones that tag you.

From a comment's menu, choose **Delete comment**, then **Delete** in "Delete this comment?". It's removed for everyone. Or block the person who wrote it, so they can't comment or react on this link again. **Unblock** lets them back in.

A link with a password keeps its comments readable only on the link itself, because the page here doesn't hold the password.

Everything about comments, reactions and their privacy is on [Insights, comments and reactions](/use/captures/insights).

## See who accepted an NDA {#nda}

If the link asks people to accept an NDA, press **NDA** at the top of the page. It shows your text and everyone who accepted, with the name they typed and when they accepted. Press **Export** to save the list as a CSV, or the record button on a row to save that one acceptance. Acceptances can't be listed after the link expires, so export them before then.

## Export to a spreadsheet {#export}

Press **Export CSV** at the top of the page. You get one row per viewer with their visits, last view, how much of a video they watched and the pages they saw. The file is made in your browser, so names never pass through our servers in the clear, and it opens in Excel, Numbers or Google Sheets.

## Insights for folder links {#folder-links}

A folder link counts which files in the folder were opened, how often and by how many people. Its panel shows **Views**, **Viewers** and **Files**, with tabs **Files** and **People** (who opened what), plus **NDA** when the link asks for one. The panel has its own **Export CSV**. The panel's **Insights** switch turns counting on or off for that link. People who open a folder link that counts views see a short note saying so. Folder links don't take comments or reactions.

## Know when someone opens a link {#link-activity}

- The bell at the top of the page lists new activity on your links. Open an item to go to its insights.
- **Email me when any link is first opened** in the share dialog sends one email the first time someone other than you opens each link.
- For a link that counts views, **Emails about this link** in the share dialog, or in **Link settings** on its insights page, chooses **Every visit**, **First visit** or **None** for that link alone. **None** also stops emails about its comments.
- More emails (New comments, Return visits, NDA accepted, Refused viewers, and a daily or weekly summary) are in Settings, under Notifications {/* link-todo: /use/drive/web/settings */}. Emails never include what a comment says.

Accounts that sign in with an access key have no email address, so they can't get link emails.

## Errors {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "Share link not found" | It isn't one of your links, or it was revoked or has expired. | Press **Back to Shared links** and pick a live link. |
| "Unlock your Drive to see names and emails." | Viewer names are encrypted with the link's key. | Unlock your Drive with your unlock password. |
| "Insights are off, so new views aren't counted." | The link's **Insights** switch is off. | Turn it on in **Link settings** (paid plans). |
| "Couldn't load insights." | The page couldn't reach the server. | Press **Try again**. |
| "This link can't be copied from here" | This browser can't rebuild the link. | Copy it on the device that made it, or make a new link. |

## Where to next {#where-to-next}

- [Share links](/use/drive/web/share-links): make a link, set its rules, turn it off.
- [Insights, comments and reactions](/use/captures/insights): comments, reactions and privacy in detail.
- [Shared drives](/use/drive/web/shared-drives): work on files together with people who have an account.
