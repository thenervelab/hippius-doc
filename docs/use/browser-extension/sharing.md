---
id: sharing
title: Share a link and see who watched
sidebar_label: Share a link and see who watched
slug: /use/browser-extension/sharing
description: How share links from the Hippius extension work, who can open them and for how long, how to copy a link again or make a new one, how to see who viewed and commented on a capture, and how to turn a link off at drive.hippius.com.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Every capture comes with a link, so sharing is a paste away. The person on the other end opens it in their browser and sees your screenshot or plays your recording, with no account and nothing to install.

## When your link is ready {#when-your-link-is-ready}

When you take a screenshot or stop a recording, a small card opens in the corner of your screen. It shows us encrypting the capture and saving it to your Captures drive, and then it says **Uploaded · Public link copied**. It's called a public link because anyone who has it can open the capture. Paste it into a chat, an email or a ticket.

<Screenshot src="/img/extension/capture-card.png" alt="The capture card after a screenshot: Uploaded, Public link copied, Anyone with the link can view, Never expires, with Copy link, Open, Edit, Copy image and Download" dark raw />

The card also lets you copy the link again, open it, download a copy, and for a screenshot, edit it or copy the image ([When it's taken](/use/browser-extension/screenshots#when-its-taken)). Its **More** menu has **Remove from this browser**, which clears the card's local copy while the copy in your Drive and the link stay. Once everything is saved, the card closes by itself after a few seconds; hover over it to keep it open.

You don't have to wait for it. You can close the card while it's still saving: the upload carries on and the link still opens. If saving fails after you closed it, the card comes back, or the Hippius button shows a **!** with what went wrong.

The link also opens in a new tab, after recordings and after screenshots, so you can check it. After a recording the tab opens as soon as you press Stop, shows the recording being saved, and turns into the link's page once it's ready. In [Settings](/use/browser-extension/captures#settings) you can choose whether the link is copied and whether it opens.

## Who can open a link, and for how long {#who-can-open-a-link-and-for-how-long}

<Unordered>
  <li><strong>Treat the link like the capture itself.</strong> Anyone with the link can view the capture in their browser, without a Hippius account or anything to install. Send it only to people you'd show the capture to.</li>
  <li><strong>It never expires on its own.</strong> The card says so: "Anyone with the link can view. Never expires." It keeps working until you turn it off (<a href="#turn-a-link-off">how</a>) or delete the capture from the popup.</li>
  <li><strong>It carries its own key.</strong> The part after the <code>#</code> is what unlocks the capture, and it never reaches us. Someone with only the part before the <code>#</code> can't open the capture. <a href="/use/browser-extension/privacy#how-your-captures-are-protected">How your captures are protected</a> explains why.</li>
</Unordered>

Links made in other Hippius apps start differently: the desktop app's capture links expire after 30 days unless you change it, for example. See [Share links for captures](/use/captures/share-links) for each app.

Sending something sensitive, or only for this week? Find the capture under **Captures** at [drive.hippius.com](https://drive.hippius.com) and share it from there, where you can choose when the link expires and add a password. Share links{/* link-todo: /use/drive/web/share-links */} in the Hippius Drive guide explains every option.

## Copy a link again {#copy-a-link-again}

Hover over a capture in the popup's list and click <BgStyledText>Copy link</BgStyledText>. If this browser made the link, you get the same link again, for as long as it's on. A capture with no link gets a new one.

A link made somewhere else, such as at drive.hippius.com, in the desktop app or in another browser, can't be copied from here, because its key stays where it was made. The popup says **It already has a share link**, so you never end up with a second link by accident, and offers two choices:

<Unordered>
  <li><BgStyledText>Create a new link</BgStyledText> makes a fresh link for the capture. The old one keeps working.</li>
  <li><BgStyledText>Open Shared Links</BgStyledText> opens your shared links at drive.hippius.com, where you can copy the existing one.</li>
</Unordered>

For a file over 300 MB, the popup says "Too large to link from here. Open it in Hippius instead." Make or copy its link at drive.hippius.com.

## See who watched {#see-who-watched}

On a paid plan, every link the extension makes comes with insights, comments and reactions switched on. You can see how many people opened the link and how much of a recording they watched, and the people you send it to can comment and react on the link's page, beside the video or screenshot.

To look, find the capture in the popup. A capture with a link shows its views at the end of its row, with reactions and comments once there are some, and the views turn blue when there's something new. Choose <BgStyledText>View insights</BgStyledText> from the row's three-dot menu to open the link's insights page at drive.hippius.com: who watched, for how long, and what they said. It works for any capture with a live link, wherever the link was made.

<Screenshot src="/img/extension/popup-row-menu.png" alt="A capture's menu in the popup, with View in Hippius, View insights, Copy link, Open link, Download and Delete from Drive" dark raw />

Comments are encrypted with the link's key, so only people with the link can read them. We can't. Reactions and view counts aren't encrypted, because we have to count them. On a paid plan, you can switch insights, comments or reactions off, or back on, for any link at drive.hippius.com.

Insights, comments and reactions are part of the paid plans, so links you make on the Free plan start with them off, and opening insights on the Free plan shows what upgrading adds. [Plans and limits](/use/browser-extension/plans) compares the plans.

## Turn a link off {#turn-a-link-off}

If a link reaches someone it shouldn't, turn it off. Anyone with it loses access straight away, and the capture itself stays in your Drive.

<Ordered>
  <li>Sign in at <a href="https://drive.hippius.com">drive.hippius.com</a> and open <strong>Shared</strong> in the sidebar, then the <strong>Shared links</strong> tab. From the popup, <BgStyledText>Open Shared Links</BgStyledText> takes you there too.</li>
  <li>Find the link, open its menu and choose <strong>Revoke</strong>.</li>
  <li>Confirm with <strong>Revoke</strong>.</li>
</Ordered>

This can't be undone; to share again, make a new link. Deleting a capture from the popup also turns off all its links, wherever they were made ([Delete a capture](/use/browser-extension/captures#delete-a-capture)).

## Next

All your links live alongside your captures. [Find and manage captures](/use/browser-extension/captures) shows how to find one again, download it, or delete it.
