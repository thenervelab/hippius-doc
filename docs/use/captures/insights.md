---
id: insights
title: Insights, comments and reactions
sidebar_label: Insights and comments
slug: /use/captures/insights
description: See how many people opened a Hippius share link, how much of a recording they watched and where they stopped, read their end-to-end encrypted comments and reactions, choose what each link collects, and get emails about your links, in the desktop app and in Hippius Drive on the web (drive.hippius.com).
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

You sent a recording to your team. Did anyone watch it? Did they get to the part that matters? Insights answer that. For each share link you can see how many times it was opened and by how many people, and for a recording, how much of it each person watched and where people stopped.

The people you send a link to can also leave comments and react with an emoji, right under the screenshot or video. We encrypt their comments end to end, so only people who have the link can read them. We can't.

Insights, comments and reactions work for any file you share by link. For [screenshots and recordings](/use/captures) on a paid plan, we switch them on for you, and links to PDF, Word and PowerPoint files start with Insights on. For documents you also see how far people read, page by page, and folder links can count which files were opened. See [Share links in the desktop app](/use/desktop/shared-links) and link insights on the web {/* link-todo: /use/drive/web/insights */} for documents, folder links and exporting to a spreadsheet.

:::info Before you start
Insights, comments and reactions need a paid Drive plan (Starter or bigger). On the Free plan, links don't count views or take comments and reactions. See [Where the switches start](#where-the-switches-start).
:::

## Open a capture's Insights {#open-a-captures-insights}

Insights open in a panel on the right, so the list you were looking at stays in view. In **Captures**, click the Insights button on a capture's row, or choose <BgStyledText>View insights</BgStyledText> from its menu (in the desktop app it's under **Share**). In the desktop app the button is a small chart icon at the end of the row's name: point at it to see how many views the capture's link has had, for example "9 views", or "Insights off" when the link isn't counting views. On drive.hippius.com the button shows the same words on the row, for example **9 views**.

You can also open them from:

<Unordered>
  <li>The link's menu in <strong>Shared</strong>, <strong>Shared links</strong>: <BgStyledText>View insights</BgStyledText>.</li>
  <li>The card right after a capture: <BgStyledText>View insights</BgStyledText> in its <BgStyledText>More</BgStyledText> menu in the desktop app, or right on the card on drive.hippius.com.</li>
  <li>Any email about your link, which takes you straight there on drive.hippius.com.</li>
</Unordered>

### A capture without a link yet {#a-capture-without-a-link-yet}

In the desktop app, every screenshot and recording on the Captures page has the Insights button, even one that has no share link yet. That happens when you've turned off **Copy a share link after capture**, for example. On those captures the button is grey, and the panel explains that Insights start once the capture has a share link.

Click <BgStyledText>Create link</BgStyledText>. We make the link, copy it to your clipboard and show its Insights right there in the panel. Views, comments and reactions are switched on for the new link where your plan includes them. On the Free plan they start off, as they do for every link (see [Where the switches start](#where-the-switches-start)).

If you shared a capture from somewhere else, such as the [browser extension](/use/browser-extension), drive.hippius.com or another computer, the desktop app finds that link too. It shows on the capture's row, and Insights open for it.

### From the menu bar {#from-the-menu-bar}

In the desktop app's menu bar window on a Mac (the system tray window on Windows), open a recent capture's menu and choose <BgStyledText>View insights</BgStyledText>, right after **Share via link…**. The main window opens on the Captures page with that capture's Insights already open, ready for you to read the comments or make a link. Linux has no menu bar window: use the Captures page there.

<Screenshot src="/img/desktop/captures/captures-insights-button.png" alt="The Captures page in the desktop app: each capture's row has a link icon and a chart icon at the end of its name, and pointing at a recording's chart icon shows the tooltip 9 views. View insights" dark raw />

<Screenshot src="/img/drive-web/captures/captures-insights-button.png" alt="The Captures page on drive.hippius.com: each row has a views button on the right, reading 9 views, 4 views, 21 views, Insights off or Insights" dark raw />

The panel shows the headline numbers first (views, people and how much they watched, with how many comments and reactions there are), then the comments, viewers and reactions, each on its own tab, so a link with dozens of comments stays easy to read. On drive.hippius.com, the line under the file name says when one of Insights, Comments or Reactions is off for the link.

On drive.hippius.com, opening a capture shows a smaller panel beside the video with just the headline numbers and the comments. **Where people stopped**, the viewers and the reactions are in the full Insights panel, which opens from the views button on the capture's row on the Captures page (for example **9 views**).

<Screenshot src="/img/desktop/captures/insights-panel.png" alt="The Insights panel in the desktop app beside the Captures page: the recording with a player, its link with Copy link, the totals 9 views, 5 viewers and 71% watched, and the Comments tab with a comment at 0:06 and the owner's reply" dark raw />

<Screenshot src="/img/drive-web/captures/insights-viewers.png" alt="The Insights panel on drive.hippius.com, Viewers tab: a Where people stopped chart across the recording, and a list of viewers with how long each watched and how much they saw" dark raw />

## What the numbers mean {#what-the-numbers-mean}

<Unordered>
  <li><strong>Views</strong>: every time the file was opened from the link. Your own visits don't count while you're signed in to Hippius Drive in that browser. Open your link in a browser where you aren't signed in, a private window for example, and that visit counts like anyone else's.</li>
  <li><strong>Unique viewers</strong>: different browsers that opened it. The same person on their phone and their laptop counts twice.</li>
  <li><strong>Completion</strong>: for each view of a recording, how much of the video was played, averaged over all views. Skipped parts don't count, and parts watched twice count once.</li>
  <li><strong>Average watch time</strong>: how long people watched, on average.</li>
  <li><strong>Where people stopped</strong>: a chart that shows, for each moment of the recording, how many views reached it. A sharp drop tells you where people lost interest or found what they needed. Each commenter appears on the chart at the moment their comment is about.</li>
  <li><strong>Viewers</strong>: everyone who watched, with how much they watched, how many visits they made, how long they spent and when they last came. Click or tap a viewer to see each of their visits. You don't see who they are: each one shows as <em>Anonymous viewer</em>, unless they also left a comment under their name in the same browser, which puts that name on their views.</li>
  <li><strong>Engaged</strong>: on drive.hippius.com and in the mobile app, a viewer who saw at least 80% of the video or document, or came back for a second visit, is marked Engaged.</li>
</Unordered>

Screenshots and other pictures get views and viewers, but no completion or chart, since there is nothing to play.

## Comments and reactions {#comments-and-reactions}

When comments are on, people who open your link see the comments in a panel beside the screenshot or video (below it on a phone), with a box to add their own. Anyone with the link can read the comments, and posting one needs a Hippius account.

People comment under their account's name, or leave it off: the **Posting as** menu next to the box offers their name (*Shown to the owner and anyone with the link*) or **Anonymous viewer** (*Your name isn't shown with this comment*). Someone who signs in with an access key has no name of their own, so they show as a short form of their account address, such as <code>5dsqam…sk63</code>, on the link's page and in your Insights. Since every comment needs a sign-in, we know which account posted it, even when it shows as Anonymous viewer. Only the name, or Anonymous viewer, is shown to you and to other viewers.

People can also reply to a comment, and a reply you post on your own link carries an **Owner** badge.

Reactions sit in a row of chips under the file: all eight of them (thumbs up, heart, tears of joy, surprised face, party popper, clapping hands, fire and raised hands), always in the same order, each with how many people picked it once someone has. One tap adds your reaction, and tapping it again takes it back. Anyone with the link sees the counts, but not who reacted. Viewing the link needs no account, while reacting needs a sign-in, the same as commenting.

A comment on a recording shows the moment in the video it was written at, so you know which part someone is talking about. On the link's page it also sits on the video's timeline, and clicking it plays the video from that moment.

Reactions on a recording keep their moment too. Other viewers see small marks on the video's timeline where people reacted, and each reaction floats up over the video as playback reaches it.

You stay in charge of what appears on your link. From a comment's menu in Insights you can delete it for everyone, or block its author from commenting and reacting on this link, and **Unblock** undoes it. Their earlier comments stay until you delete them.

<Screenshot src="/img/drive-web/captures/insights-comments.png" alt="The Comments tab of the Insights panel on drive.hippius.com: comments marked with the moment in the recording they refer to, an Owner reply under the first one, and Newest and Oldest sorting" dark raw />

<Screenshot src="/img/drive-web/captures/insights-reactions.png" alt="The Reactions tab of the Insights panel on drive.hippius.com, with a bar and a total for each emoji people reacted with" dark raw />

### Mention someone in a comment {#mention-someone-in-a-comment}

To get someone's attention in a comment or a reply, type `@` and pick them from the list that appears. You can tag the link's owner and anyone who has commented under a name. The owner shows as **Owner** until they've replied under their own name, and people who commented anonymously can't be tagged.

When someone tags you as the owner, you see it in Insights, on drive.hippius.com and in the desktop app: the mention is highlighted, the comment says **Mentioned you**, and a **Mentions you** filter next to the sort shows only the comments that mention you. Who was tagged is sealed inside the encrypted comment along with the words, so we can't see it either.

## Choose what each link collects {#choose-what-each-link-collects}

Each link has three switches: **Insights** (counting views and watch time), **Comments** and **Reactions**. A fourth, **Allow download**, decides whether people can download the file or only view it (a paid plan feature, see [Share links in the desktop app](/use/desktop/shared-links#control-what-people-can-do)). When Insights is on, people who open the link see a short note on the page: *The owner can see views and reading time*. What you actually see is how many views and viewers the link had, how long they spent, and a name only for people who commented under their name.

You'll find them in the share dialog when you make a link, and later in the link's Insights, behind the gear at the top of the panel (**Link settings**). Changes apply straight away. Turning one off stops new views, comments or reactions from being added, and what was already collected stays in your Insights.

<Screenshot src="/img/desktop/captures/link-settings.png" alt="Link settings opened from the gear in the desktop Insights panel: Watermark, Allow download, Expiry set to a date, Password, the Insights, Comments and Reactions switches turned on, and Emails about this link" dark raw />

### Where the switches start {#where-the-switches-start}

| | Desktop app | Hippius Drive on the web |
|---|---|---|
| Screenshots and recordings, paid plan | On | On |
| Screenshots and recordings, Free plan | Off | Off |
| PDF, Word and PowerPoint files, paid plan | Insights on, the others off | Insights on, the others off |
| Other files, and any file on the Free plan | Off | Off |

On the Free plan, turning a switch on shows an upgrade prompt instead, *Insights, comments and reactions are available on paid Drive plans*, with an **Upgrade** button. Insights, comments and reactions only work while you're on a paid plan: on the Free plan, links don't count new views or take new comments and reactions. If you move from a paid plan to Free, what your links already collected stays, and their Insights show the totals (how many views and how many people). Completion, the chart and the viewer list come with paid plans. You can always turn a switch off. On drive.hippius.com, a Free plan link that isn't counting views shows the upgrade card in its Insights instead of numbers.

In the desktop app, **Track views, comments and reactions** in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording) decides where the switches start for your captures.

## Emails about your links {#emails-about-your-links}

We can email you when something happens to your links, so you don't have to keep checking. Each kind of email has a switch of its own:

<Unordered>
  <li><strong>First views</strong> (<strong>First view</strong> on the web): when a link is opened for the first time.</li>
  <li><strong>Return visits</strong>: when people come back to a link a day or more later.</li>
  <li><strong>New comments</strong>: comments are encrypted, so the email says how many there are, not what they say.</li>
  <li><strong>NDA accepted</strong>: when people accept the NDA on a link.</li>
  <li><strong>Refused viewers</strong>: when your allow list turns someone away, with a link to let them in.</li>
  <li><strong>Summary</strong> (<strong>Summary email</strong> on the web): views and comments across all your links, <strong>Daily</strong>, <strong>Weekly</strong> or <strong>Off</strong>.</li>
</Unordered>

Choose them in the desktop app under [Settings, Notifications, Emails about your links](/use/desktop/settings#emails-about-your-links), or on drive.hippius.com under Settings, **Notifications**, **Share link emails** {/* link-todo: /use/drive/web/settings */}. Each email also has a link to stop that kind of email.

An account that signs in with an access key has no email address, so there's nowhere to send these. The web app says *To get an email when your links are opened, sign in with Google or Apple.*

<Screenshot src="/img/desktop/captures/settings-link-emails.png" alt="Emails about your links in the desktop app's Settings, Notifications: switches for First views, Return visits, New comments, NDA accepted and Refused viewers, and Summary set to Weekly" dark raw />

The apps can tell you too. The [desktop app](/use/desktop/shared-links#link-activity) shows a notification when your links get new views, and so does the [mobile app](/use/mobile/shared-links) on a paid plan.

## Privacy {#privacy}

Share links are public: anyone who has the full link can open the file. Insights, comments and reactions follow the same idea, and we keep what we can see to a minimum.

**Who can read comments.** Comments, the names people comment under and who they tag are encrypted with the link's key, the part after the `#` that browsers never send to a server. Anyone with the link can read them, and we can't. That's also why comment emails only tell you how many there are. We do know which account posted each comment, because posting needs a sign-in, and that includes comments posted as Anonymous viewer.

**Reading them on a new device.** The app needs that key again before it can show you the comments. On drive.hippius.com, Hippius Drive looks for it wherever your browser already has it: the tab you made the link in, your Drive if it's unlocked, another Hippius Drive tab you have open, the link's own page if you opened it in this browser, or the browser extension when you open Insights from it. When it finds the key, the comments open straight away, with no password. Only when none of those has it does Insights ask for your unlock password {/* link-todo: /use/drive/web/unlock-password */}, the same one that opens your Drive. The desktop app finds the key in your account by itself. If it can't, a comment shows as *This comment couldn't be read*, and opening the full link in your browser still shows every comment on the link's own page. Comments on a link with a password are only shown on that page, after the password.

**What isn't encrypted.** Reactions, the moment in a recording each reaction was added at, and view counts. We have to count them, so we can see which emoji were picked and where, and how many views a link had, but never the file. We keep only numbers, never what was on screen.

**How viewers are counted.** A view carries no account or IP address, only a random ID kept in the viewer's browser. That browser sends the same ID to every Hippius link it opens, so the ID isn't private to one link. If someone comments under their name in the same browser, their name appears next to their views in your Insights.

If a link reaches someone it shouldn't, turn it off in **Shared**, **Shared links**. From then on nobody can open the link, its comments or its reactions. See [Share links for captures](/use/captures/share-links#turn-a-link-off).

## Where to go next

<Unordered>
  <li><a href="/use/captures/share-links">Share links for captures</a>: who can open them, chat previews, and turning a link off.</li>
  <li><a href="/use/captures/plans">Free and paid plans</a></li>
  <li><a href="/use/captures/troubleshooting">Troubleshooting &amp; FAQ</a></li>
</Unordered>
