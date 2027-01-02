---
categories:
  - Announcements
  - Releases
date: "2027-01-02"
description: TV mode plays your films, music, books and games from the couch, your phone is the remote, guests join a game with theirs, and Nomad runs on Android TV.
title: "Nomad 1.88: TV mode"
---

Everything below is in [Nomad 1.88.0](https://github.com/knownasilya/nomad/releases/tag/v1.88.0). Your app updates itself, or you can download it from the release page.

## Your films, music, books and games on the big screen

[TV mode](/docs/api/beginner/tv-mode/) shows what's in a Space on a screen you can use from across the room, with arrow keys, a TV remote or a game controller. Open the main menu and choose **TV Mode**. It remembers where you were in each film, song and book, and only you see that, even in a shared Space.

<img src="/posts/whats-new-in-1-88/tv-mode.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="TV mode's home screen with a film to resume, a Continue row with a note, a PDF, a song and a book, and a row of films and videos." />

Everything comes from the files you already keep in Assets and Notes. Nothing is looked up online. MP4, WebM, MKV, AVI, WMV and MPEG files play, with Dolby Digital and DTS sound, and the subtitles kept inside a film work too.

Press the microphone and say what you want, like "Play the long ferry" or "Skip two minutes". Speech recognition runs on your computer. If you say something looser, **Ask your AI** can pick something from what's in the Space.

## On an Android TV

The Android app is now also an app for Android TV and Google TV. Put the `.apk` from the release page on the TV, then link it by scanning a QR code with your phone or typing a code on your computer.

<img src="/posts/whats-new-in-1-88/link-tv.webp" width="700" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The TV's Link this TV page, with a QR code to scan and a code to type under Settings, Devices on a computer." />

This part is new and has not been tried on a real TV yet. If something is off on yours, please [tell us](https://github.com/knownasilya/nomad/issues).

## Your phone is the remote

On a phone linked to your computer or TV, **My Library → More → Remote** moves around, plays, pauses and types. **Speak** turns what you say into words on the phone and sends them over. The **Controller** tab is a game controller, and it vibrates when you press a button or when a game tells it to.

<img src="/posts/whats-new-in-1-88/phone-remote.webp" width="560" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's Remote tab with arrows around an OK button and Back, Speak, TV mode and Search keys, and its Controller tab with a stick and A, B, X and Y buttons." />

## Games, and friends who can just join in

Under **Games and apps** there are three games to add: [Chess](/docs/templates/chess/) on a 3D board, [Magpies](/docs/templates/magpies/), a race to fill your nest for up to four, and [Moonbeam](/docs/templates/moonbeam/), a quiet puzzle with mirrors. Each one is a drive of your own, so you can change its code.

<img src="/posts/whats-new-in-1-88/chess-3d.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Chess on a wooden 3D board, with buttons to play the computer, two players here or two devices, and a switch between the 3D and the flat board." />

<img src="/posts/whats-new-in-1-88/magpies.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Magpies: four birds collecting buttons and rings on a lawn, each with its own nest and score in a corner." />

Your guests don't need Nomad to play. Press **Invite players** and have them scan the code: a controller opens in their phone's browser, for up to eight phones on the same Wi-Fi. They can press buttons in the game and nothing else.

<img src="/posts/whats-new-in-1-88/invite-players.webp" width="700" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="TV mode's Invite players panel with a QR code, and the controller it opens on a guest's phone, playing Magpies." />

If you make games, the new [`nomad.input`](/docs/api/apis/nomad.input/) gives your page one set of buttons for the keyboard, controllers, TV remotes and phones.

## Nomad reads to you

PDFs, e-books, text files and Notes have a **Read aloud** button. Nomad marks each sentence as it goes, and you can change the voice and the speed or skip back. The voice is free, speaks 31 languages and runs on your computer after one download (about 141 MB), so your documents stay there.

<img src="/posts/whats-new-in-1-88/read-aloud.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A PDF open in Assets with the read aloud bar under it, showing the sentence being read, the voice and the speed." />

## Big files stream

A film in a drive or in Assets used to be read whole before it started. Now it plays right away and you can jump around in it, on the computer and the phone. Assets take files up to 20 GB, and a page can write files of any size with [`nomad.fs`](/docs/api/apis/nomad.fs/).

Update all your devices if you use Draft Mode with big files: an older Nomad can't open a staged file over 8 MB from this version.

## Hosting pauses in battery saver mode

While your computer or phone is in its battery saver mode, Nomad stops hosting other people's drives, and starts again when it ends. Your own drives stay online from your computer. A switch in **Settings → Browser Settings**, and on the phone's Hosting screen, turns the pause off.

<img src="/posts/whats-new-in-1-88/battery-saver.webp" width="421" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A drive's Online tab in site info saying Hosting paused while battery saver is on. Shares it again when it's off." />

## More

- **Covers and pictures.** Songs in Assets show the cover kept in the file, and videos a picture from the film.
- **YouTube tabs close without asking.** Closing one no longer asks whether to leave the site.
- **Tab names on the phone** follow the page's title as it changes.
- **Your other devices fold up** in the phone's tab grid, and the recent sites list shows each site once.
