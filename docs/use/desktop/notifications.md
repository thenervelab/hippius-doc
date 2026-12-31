---
id: notifications
title: Notifications
sidebar_label: Notifications
slug: /use/desktop/notifications
description: Read and clear notifications in the Hippius Drive desktop app from the bell or the Notifications page, open one for details, and choose which kinds you get in Settings, Notifications.
---

import Screenshot from '@site/src/components/Screenshot';

Notifications tell you what happened while you were busy: a sync that finished or failed, a low account balance, new views on your links, and app updates. The app keeps them on this computer, so you can read them later.

:::info Before you start
You are signed in to the desktop app. The bell is at the top right of the window, next to **?**. There is no Notifications entry in the sidebar.
:::

## What you can get notified about {#categories}

| Kind | What it covers |
| --- | --- |
| **Account balance** | Low balance warnings and completed top ups. |
| **Drive** | Finished syncs and failures, with the files involved. |
| **Chat** | Team chat messages and mentions. Team chat isn't in the released app yet, so this switch has no effect for now. |
| **Link activity** | New views on your shared links. See [Get notified about new views](/use/desktop/shared-links#link-activity). |

You always see app update notices. You choose the other kinds in [Settings, Notifications](/use/desktop/settings#notifications). Emails about your links, such as first views and comments, are set in [Emails about your links](/use/desktop/settings#emails-about-your-links).

## Check your notifications from the bell {#bell}

Press the bell. The number on it is how many you haven't read. A finished sync is listed already read, so it doesn't add to the number: the number shows what needs you, such as a sync that failed.

- Pick a kind from the menu at the top right of the panel to see only those.
- **Mark all as read** marks everything as read.
- **Clear all** deletes them all, after you confirm.
- Click a notification to open it on the Notifications page, or press **View more** at the bottom to open the page.

With the panel open, the arrow keys move between the notifications, **Mark all as read**, **Clear all** and **View more**, and Enter opens the one you're on.

<Screenshot src="/img/desktop/notifications/notifications-dropdown.png" alt="The notifications panel open under the bell, with Mark all as read, Clear all and a filter at the top, recent notifications with unread dots, and View more at the bottom" dark raw />

## Use the Notifications page {#notifications-page}

The page lists your notifications on the left and shows the one you select on the right.

- The tabs at the top show **All** or one kind at a time. Only the kinds you turned on in Settings have a tab.
- **All** and **Unread** switch between every notification and only the ones you haven't read.
- **Mark all as read** marks everything as read.
- **Clear all** asks "Delete all notifications?" and says this can't be undone. Press **Delete all** to confirm. You'll see "All notifications deleted".

<Screenshot src="/img/desktop/notifications/notifications-hub.png" alt="The Notifications page: tabs for All, Drive, Account balance, Chat, Link activity and Hippius, All and Unread, Mark all as read and Clear all buttons, the list of notifications, and an empty panel saying Select a notification to view details" dark raw />

## Open a notification {#details}

Select a notification to read it in full on the right. A **Drive** notification lists the files that were uploaded, downloaded or deleted, with their sizes.

- **Mark as read** or **Mark as unread** changes its state.
- The **⋯** menu at the top right of the panel has the same choices and **Delete this notification**.

<Screenshot src="/img/desktop/notifications/notification-details.png" alt="A New views notification opened on the Notifications page: the panel on the right shows the message with Mark as read and View insights buttons" dark raw />

## Choose what you get {#notification-settings}

Open **Settings**, then **Notifications**, and turn each kind on or off under **In the app**. The change saves at once, and from then on the bell and the page show only the kinds that are on. The same section has your email choices. See [Settings, Notifications](/use/desktop/settings#notifications).

If every kind is off, the bell and the page say "Notifications are off" and "Choose what you want to hear about.", with **Notification settings** to take you there.

## If something goes wrong {#errors}

| What you see | What to do |
| --- | --- |
| "Couldn't load notifications." | Press **Try again**. If it stays, restart the app. The bell and the page keep what they already showed, so this doesn't mean you have none, or that your notifications are off. |
| "Couldn't refresh notifications." above the list | The list is what you had before. Press **Try again** to load the newest. |
| "Couldn't mark your notifications as read" | Try again in a moment. |
| "Failed to delete notifications" | Try **Clear all** again. |
| "Couldn't load your notification settings." in Settings | Press **Try again** next to the message. |
