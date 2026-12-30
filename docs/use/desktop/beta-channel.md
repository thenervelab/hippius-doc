---
id: beta-channel
title: Beta channel
sidebar_label: Beta channel
slug: /use/desktop/beta-channel
description: Join the Hippius Drive desktop beta to get new features before they are fully stabilized, and go back to the stable version whenever you want, from Settings, Updates, Release channel.
---

import Screenshot from '@site/src/components/Screenshot';

We ship the desktop app on two release channels: **Stable**, which everyone gets by default, and **Beta**, which gets new features first, before they are fully stabilized. You can move between them whenever you like, and your account, files and synced folders stay as they are.

:::info Before you start
- You are signed in to the desktop app.
- On Linux, have a terminal ready: the app can't install a new version by itself there (see [On Linux](#on-linux)).
:::

## Which channel should I use? {#which-channel}

| | Stable | Beta |
|---|---|---|
| Who it's for | Everyone, by default | People who want new features early and don't mind rough edges |
| How often it updates | Less often | More often |
| How tested it is | More thoroughly | Less: features are still settling |
| Version looks like | A plain number | A number ending in `-beta`, such as `0.7.1-beta.2` |

If you rely on Hippius for work you can't afford to interrupt, stay on Stable. You don't need the beta for anything we have already released: [screenshots and screen recording](/use/captures), for example, are part of the stable app.

## Join the beta {#join}

1. Open **Settings**, then **Updates**.
2. Under **Release channel**, choose **Beta**.
3. The dialog **Explore the beta channel** says: "You get the newest features first. They are not fully stabilized, so expect rough edges. You can go back to the stable version at any time in Settings." It ends with the version it will install: "Hippius Drive will download `<version>` and restart." Press **Switch to Beta**.

On macOS and Windows, the app downloads the beta build ("Downloading… N%"), shows "Installed" and "Hippius Drive will restart now.", and restarts. You don't need to uninstall anything or download a file yourself.

You're done when **Settings**, **Updates** shows **Beta** selected and a version that ends in `-beta`.

<Screenshot src="/img/desktop/beta-channel/join-beta-dialog.png" alt="The Explore the beta channel dialog, which says you get the newest features first, you can go back to the stable version in Settings, and the app will download the beta and restart, with Cancel and Switch to Beta buttons" dark raw />

The account menu at the bottom of the sidebar has a shortcut to the same dialog, **Explore beta**. It may move in a later version, so Settings is the place to look.

<Screenshot src="/img/desktop/beta-channel/explore-beta-menu.png" alt="The account menu open at the bottom of the sidebar, listing Theme, Settings, Open Drive on the web, Check for updates, Explore beta and Log Out" dark raw />

## Go back to Stable {#leave}

1. Open **Settings**, then **Updates**.
2. Under **Release channel**, choose **Stable**. (On the beta, the account menu shows **Leave beta** for the same thing.)
3. The dialog **Leave the beta channel** says you will move back to the stable version, which changes less often and is more thoroughly tested. Press **Leave beta**.

The app downloads the stable build and restarts, the same way joining did.

<Screenshot src="/img/desktop/beta-channel/leave-beta.png" alt="The Leave the beta channel dialog, which says you move back to the stable version and the app will download it and restart, with Cancel and Leave beta buttons" dark raw />

## On Linux {#on-linux}

The `.deb` package can't replace itself, so on Linux the dialog's button reads **Open GitHub Releases** instead. It opens the [releases page](https://github.com/thenervelab/hippius-desktop/releases). Download the `.deb` for the channel you chose and install it the same way you installed the app:

```bash
sudo apt install ./Hippius_<version>_amd64.deb
```

Stable updates on Linux work the same way.

## If the switch fails {#errors}

| What you see | What it means | What to do |
| --- | --- | --- |
| "Could not switch channel" | The download or install didn't finish. Nothing changed. | Check your connection and try again from **Settings**, **Updates**. |
| "Couldn't check this computer's release channel." | The app couldn't read which channel it is on. | Press **Try again** next to the message. |

## What doesn't change {#what-does-not-change}

Switching channels only changes which build of the app you run. It doesn't touch:

- your account or your recovery seed,
- your unlock password,
- your files, or anything already synced,
- your synced folders and their settings.

## Report something you find {#report}

Finding problems early is the whole point of the beta, so we want to hear from you. If something looks wrong, tell us through [Help & Support](/use/help-support). Say you are on the beta and give the version shown in **Settings**, **Updates**, so we know which build to look at.
