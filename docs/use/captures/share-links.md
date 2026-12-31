---
id: share-links
title: Share links for captures
sidebar_label: Share links
slug: /use/captures/share-links
description: Every Hippius screenshot and recording gets a public share link. Learn how long it lasts in each app, who can open it, how chat previews, views, comments and reactions work, how to change its expiry, turn it off, and remove a capture and its links completely.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

You usually take a capture to show it to someone, so we make the link for you. As soon as a screenshot or recording is saved, we create its share link and copy it to your clipboard. Paste it anywhere.

## Who can open a capture link {#who-can-open-a-capture-link}

Anyone you send the link to can open it in a browser, with no Hippius account, and see the screenshot or play the video right on the page, with a button to download it. Links open on drive.hippius.com.

The link keeps working until you turn it off, unless you choose otherwise:

<Unordered>
  <li><strong>Desktop app</strong>: until you turn it off, unless you changed <strong>Links expire after</strong> in Settings, General, <a href="/use/desktop/settings#files-and-links">Files and links</a> (1 day, 7 days, 30 days or Never). The card after a capture says so: <em>Anyone with the link can view. Never expires.</em>, or for example <em>Expires in 7 days.</em> The same setting decides how long a link from <strong>Copy link</strong> lasts.</li>
  <li><strong>Hippius Drive on the web</strong>: until you turn it off. The card says <em>Anyone with the link can view. Never expires.</em></li>
  <li><strong>Browser extension</strong>: until you turn it off.</li>
</Unordered>

When a link expires, anyone who opens it sees that it's no longer available, and we delete its copy of the file. To keep it longer, [change its expiry](#a-link-with-an-expiry-or-a-password) before it ends.

The key that unlocks the file is inside the link, after the `#`, so it never reaches us (see [Privacy and encryption](/use/captures#privacy-and-encryption)). The page shows the file and nothing about you: no email address, no account details.

<Screenshot src="/img/drive-web/captures/capture-link-signed-out.png" alt="A recording's link opened on drive.hippius.com by someone who is not signed in: the video with comment markers on its timeline, reaction buttons under it, a note that the owner can see views, and a Comments panel with a Sign in to comment button" dark raw />

Sharing is unlimited on every plan, including Free.

A capture link is an ordinary share link, so it shows up next to the links you made yourself, and you manage it there the same way: in the desktop app under **Shared**, tab **Shared links** (see [Share links in the desktop app](/use/desktop/shared-links)), and on drive.hippius.com under **Shared**, tab **Shared links** (see [share links on the web](/use/drive/web/share-links)). The only difference is how it starts: a link you make yourself asks you for an expiry first (it starts on 7 days), while a capture link is ready the moment you need it.

## A preview when you paste the link in a chat {#a-preview-when-you-paste-the-link-in-a-chat}

Paste a screenshot's link into Slack, Discord, WhatsApp or most other chat apps and the chat shows the screenshot itself, instead of a plain grey card. A recording's link shows its first frame with a play button and how long it is.

To make that possible, we upload a small preview picture along with the link. Chat apps can't decrypt anything, so the preview picture and the file name aren't encrypted. Everything else, including the full-size file, stays end-to-end encrypted.

We make the link and its preview the moment a capture is saved, before you'd have a chance to open the editor. So if you're about to capture something private, turn previews off first (see below). If a capture you just took shows something it shouldn't:

<Unordered>
  <li><strong>In the desktop app</strong>, click the picture on the capture's card to open the <a href="/use/captures/edit">editor</a>, blur what needs hiding, and save with <strong>Replace the original</strong>. The edited picture gets a new link, and the old link stops working. Copy the new link from the message that appears after saving.</li>
  <li><strong>Anywhere else</strong>, <a href="#turn-a-link-off">turn the link off</a> first, then blur the picture in the editor and share the edited version.</li>
</Unordered>

Previews are on for captures unless you turn off **Show a preview in chats**, in the capture bar's <BgStyledText>Options</BgStyledText> (desktop app and web) or in desktop [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording). For other pictures and videos, the share dialog has the same switch, off to begin with. A link with a password never gets a preview, since the preview would show what the password protects. On drive.hippius.com you can also take the preview off a link later: open its menu in **Shared links** and choose **Remove chat preview**.

## Views, comments and reactions {#views-comments-and-reactions}

A capture link can also tell you how many people watched, and let them reply. You see how many people opened it and, on a paid plan, how far into a recording they got. Viewers can comment and react right on the link's page, beside the video or screenshot. Comments are end-to-end encrypted with the link's key, while reactions and view counts aren't.

Each link has its own Insights, Comments and Reactions switches, in the share dialog and in the link's Insights. On paid Drive plans they start on for screenshots and recordings; on the Free plan they start off. People need no account to open the link, and need to sign in to comment or react.

<Screenshot src="/img/desktop/captures/share-dialog.png" alt="The Share link dialog in the desktop app for a recording: Expires choices, the Require a password, Insights, Comments, Reactions, Email me when any of my links is first opened and Show a preview in chats switches, and Cancel and Create share link buttons" dark raw />

How views are counted, what the Free plan shows, emails about your links and the privacy details are all in [Insights, comments and reactions](/use/captures/insights).

## Turn a link off {#turn-a-link-off}

When you no longer want people to open a capture, turn its link off. In the apps this is called **Revoke**.

<Ordered>
  <li>Open <strong>Shared</strong> in the sidebar, then the <strong>Shared links</strong> tab. In the desktop app, right after a capture, <strong>Manage link</strong> in the card's <BgStyledText>More</BgStyledText> menu takes you straight there.</li>
  <li>Open the link's menu and choose <BgStyledText>Revoke</BgStyledText>.</li>
  <li>Confirm. The dialog asks <em>Revoke this link?</em>: press <strong>Revoke link</strong> in the desktop app, or <strong>Revoke</strong> on drive.hippius.com.</li>
</Ordered>

The link stops working at once for everyone who has it, and we delete its encrypted copy. You're done when the link is no longer in your list of live links. You can turn a link off from either app, whichever one made it. While the desktop app's capture card is still on screen, **Revoke link** in its More menu does the same: it asks *Revoke this link? Anyone who has it won't be able to open it.*, and you press **Revoke link** (or **Keep link** to leave it on).

Turning a link off also deletes its chat preview picture from our servers. A chat app that already showed the preview keeps its own copy, though, and we can't reach it. If the preview itself shouldn't be seen, delete the message in the chat as well.

## Delete a capture and its links {#deleting-a-capture-doesnt-end-its-link}

A share link is its own encrypted copy of the file, made when the link was created. So deleting the capture from your Drive doesn't, on its own, end the link.

<Unordered>
  <li><strong>Move to Trash</strong> (what Delete does by default) keeps the link working. You can still restore the capture from Trash for 30 days.</li>
  <li><strong>Delete forever</strong> asks first. When you delete a capture forever from Captures or a drive (not from Trash) and it has links, the dialog offers <strong>Also turn off its links</strong>, ticked to begin with. Leave it ticked and the links stop working when the capture is deleted. Untick it and they keep working: <em>The links keep working. You can turn them off in Shared Links.</em> (desktop) or <em>Its links keep working. You can turn them off on the Shared page, under Shared links.</em> (web).</li>
</Unordered>

To delete forever in the desktop app, hold <BgStyledText>Option</BgStyledText> (<BgStyledText>Alt</BgStyledText> on Windows and Linux) while you open the menu, or press <BgStyledText>⌘⌥⌫</BgStyledText> (<BgStyledText>Shift+Delete</BgStyledText> on Windows and Linux). On drive.hippius.com, press <BgStyledText>Shift+Delete</BgStyledText>. A capture already in Trash has no **Also turn off its links**: revoke its links in **Shared**, **Shared links** first. In both apps, **Skip Trash when deleting** in Settings makes every delete a Delete forever. See [Trash in the desktop app](/use/desktop/trash) and [Trash on the web](/use/drive/web/trash).

The [browser extension](/use/browser-extension/captures#delete-a-capture) works differently: deleting a capture from its popup turns off the capture's links first, wherever they were made, and then deletes the file.

<Screenshot src="/img/desktop/captures/delete-forever-links.png" alt="The Delete forever dialog in the desktop app for a recording, which says it will be deleted and can't be undone, with Also turn off its links ticked, and Cancel and Delete forever buttons" dark raw />

Edits work much the same way. If you [edit a screenshot](/use/captures/edit) and replace the original, a link made before the edit keeps showing the old picture. The exception is the desktop app's capture card: replacing the original from there gives the edited picture a new link and turns the old one off.

## Remove a capture completely {#remove-a-capture}

To make sure nobody can open a capture any more and it's gone from your account:

<Ordered>
  <li>Turn off every link to it: open <strong>Shared</strong>, <strong>Shared links</strong>, find each link for the capture and <a href="#turn-a-link-off">revoke it</a>.</li>
  <li>Delete the capture: in <strong>Captures</strong>, open its menu and choose <strong>Move to Trash</strong>.</li>
  <li>Delete it from Trash: open <strong>Trash</strong>, then delete the capture forever or press <strong>Empty Trash</strong>. Until then it still uses storage and can be restored.</li>
  <li>If you pasted the link in a chat with a preview, delete that message too: the chat app keeps its own copy of the preview picture.</li>
</Ordered>

You're done when the capture is in neither Captures nor Trash, and no live link for it is left in Shared links. If you delete forever from Captures with **Also turn off its links** ticked, steps 1 to 3 happen in one go.

## A link with an expiry or a password {#a-link-with-an-expiry-or-a-password}

Sending something sensitive, or only for this week?

<Unordered>
  <li><strong>To change when a link ends</strong>, open <strong>Shared</strong>, <strong>Shared links</strong>, open the link's menu and choose <BgStyledText>Change expiry</BgStyledText>. The link itself stays the same, so there's nothing to send again.</li>
  <li><strong>To add a password</strong>, make a new link: a password can't be added to a link that exists. Turn the capture's automatic link off first (<a href="#turn-a-link-off">Turn a link off</a>). Then open the capture's menu in <strong>Captures</strong>, choose <strong>Share</strong> and then <strong>Share via link</strong> (desktop app) or <strong>Share</strong> (web), choose when the link expires, turn on <strong>Require a password</strong>, and create the link. Send the password separately.</li>
</Unordered>

On drive.hippius.com every capture gets a link. In the desktop app you can stop links being made automatically: turn off **Copy a share link after capture** in the capture bar's <BgStyledText>Options</BgStyledText>, or in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording). Your captures are then only saved to your drive, and you share the ones you choose, when you choose. When you want a link for one, choose **Share**, then **Share via link** from its menu, or open its Insights and press <BgStyledText>Create link</BgStyledText> (see [A capture without a link yet](/use/captures/insights#a-capture-without-a-link-yet)).

## Storage {#storage}

Like every file link, a capture link keeps its own encrypted copy of the file with us, and that copy counts toward your storage, on top of the capture itself in your Drive. So a shared screenshot or recording uses about twice its size while its link is live. The chat preview picture doesn't count.

We check for room before we upload a link's copy. If you're at your plan's limit (10 GB on the Free plan), the link isn't made: free up some space or upgrade, then make the link again. When you turn a link off or it expires, we delete its copy and the space comes back within a few minutes. A link that never expires keeps using space until you turn it off.

## Where to go next

<Unordered>
  <li><a href="/use/captures/insights">Insights, comments and reactions</a>: how many people watched, what they said, and what each link collects.</li>
  <li><a href="/use/desktop/shared-links">Share links in the desktop app</a> and <a href="/use/drive/web/share-links">share links on the web</a>: everything about managing links.</li>
  <li><a href="/use/captures/edit">Edit a screenshot</a> before you share it.</li>
  <li><a href="/use/captures/troubleshooting">Troubleshooting &amp; FAQ</a>, including custom domains for links.</li>
</Unordered>
