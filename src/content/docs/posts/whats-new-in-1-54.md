---
categories:
  - Announcements
  - Releases
date: "2026-12-05"
description: Bring your Arc Spaces, Favorites and pinned tabs into Nomad, keep bookmarks in folders, make Nomad your default browser for every web link, and sign in to websites with passkeys.
title: "Nomad 1.54: move from Arc, and sign in with passkeys"
---

Everything below is in [Nomad 1.54](https://github.com/knownasilya/nomad/releases/tag/v1.54.0). Your app updates itself, or you can download it from the release page.

## Import from Arc

**My Library → Import** brings your Arc browser setup into Nomad. You can also open it from the Spaces menu with **Import from Arc…**. Nomad finds Arc's sidebar file on your Mac or Windows computer, or you pick it. Then it lists Arc's Spaces with what each one holds. Tick the ones you want.

![My Library's Import page in light and dark: four Arc Spaces (Work, Personal, Side projects, Reading) with their Favorites, pinned tabs and folders, a switch on each, and an "Import 4 Spaces" button](/posts/whats-new-in-1-54/arc-import.webp)

- Each Arc Space goes into the Nomad Space with the same name, or into a new one in a close color.
- Arc's Favorites become pinned pages at the top of that Space's sidebar.
- Pinned tabs in folders become bookmarks in that Space, in the same folders. Pinned tabs outside a folder are pinned too, if you tick that box.
- Today's tabs, easels, notes and `arc://` pages stay in Arc.

Import again any time, and only what's new comes across.

## Bookmark folders

Bookmarks can now live in folders. In **My Library → Bookmarks**, make a folder, rename or move it, and drag bookmarks and folders onto a folder. Search looks in every folder. When you save a bookmark, its popup has a Folder field that suggests the folders you have. On the phone, My Library → Bookmarks opens folders too, and back steps up a folder.

![My Library's Bookmarks in light and dark, open on the folder "Dev": the folders Docs and Tools with their bookmark counts, a "Pull requests" bookmark, and Rename, Remove folder and New folder buttons](/posts/whats-new-in-1-54/bookmark-folders.webp)

Bookmarks on desktop now belong to a Space, as they do on the phone. So the bookmarks you save on your phone, and the ones you import from Arc, show on your computer.

## Smoother everyday browsing

- **Nomad as your default browser.** Settings → General now has one switch for web links, http:// and https://. Before, only http:// links opened in Nomad, so most links from your other apps still went to your old browser.
- **Ctrl+Tab goes back to your last tab.** The tab switcher lists the tabs in the Space you're in, the most recently used first. A quick Ctrl+Tab takes you back and forth between two tabs.
- **Next and previous tab stay in the Space.** They no longer step into tabs from your other Spaces. On a Mac, Cmd+Shift+[ and ] switch tabs too.
- **Tab groups belong to a Space.** A Space's sidebar shows only its own groups.
- **A faster start.** Nomad opens only the tab you're on when it starts. Your other tabs show their names and load when you open them.
- **New shortcuts:** Cmd+Shift+C (Ctrl+Shift+C) copies the page's address, Cmd+S (Ctrl+S) shows or hides the sidebar, and Window → Spaces switches Space, with Ctrl+1 to 9 on a Mac and Alt+1 to 9 elsewhere. A page that uses one of these keys itself still gets it.

![The Ctrl+Tab switcher in light and dark: Browsing History, New Tab (selected), Notes and Reader](/posts/whats-new-in-1-54/tab-switcher.webp)

## Passkeys for websites

A passkey signs you in to a website without a password. Until now, a site that offered one got an error in Nomad. Now Nomad keeps your passkeys itself, the way a password manager does.

When a site offers to make a passkey, Nomad asks first. It shows the site, the account the passkey is for, and where it will be kept. On a Mac with Touch ID, you confirm with your finger.

![The "Save a passkey" prompt in light and dark, for login.trailhead.example and the account Ada Lovelace, with Cancel and "Save with Touch ID" buttons](/posts/whats-new-in-1-54/passkey-save.webp)

When you sign in, Nomad asks again. If you have more than one account on the site, pick the one to use.

![The "Sign in with a passkey" prompt in light and dark, with two accounts to pick from: Ada Lovelace, last used 2 days ago, and Lovelace Lab, saved 3 hours ago](/posts/whats-new-in-1-54/passkey-sign-in.webp)

Your passkeys stay on this computer, encrypted with its keychain. They don't sync to your other devices or go into shared Spaces. A site never gets the key itself, and no page can draw or press the prompt for you.

If you keep a passkey somewhere else, such as on your phone or a security key, pick **Use a phone or security key instead** in the prompt.

**My Library → Passkeys** lists your passkeys by site, with when each one was saved and last used. You can delete one there.

![My Library's Passkeys page in light and dark: passkeys for github.com, pastel.example and trailhead.example, each with when it was saved and last used and a delete button](/posts/whats-new-in-1-54/passkeys-library.webp)

Passkeys work on desktop for https sites and for `http://localhost`, so you can test your own sign-in page. They aren't on the phone yet.

## Your AI stops when it goes in circles

Sometimes the AI repeated the same step without getting anywhere, for example reading a saved value again and again while it waited for it to change. A Job could do this for as long as it ran. Now Nomad notices when a step gives the same result again. After the third time it tells the AI that calling again won't change anything. After the sixth, it tells the AI to answer now, and it ends the turn if the AI keeps going. Code the AI runs is stopped too when it makes the same call ten times.

## Also in 1.54

The built-in Blog and Forum templates now find your profile with the drive picker. They ask once, then remember it.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
