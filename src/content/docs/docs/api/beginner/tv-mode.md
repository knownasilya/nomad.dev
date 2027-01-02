---
title: TV Mode
description: Play your films, music, books and games from the couch, speak to Nomad, and have a PDF read aloud.
---

TV mode shows the films, music, books and games in a Space on a screen you can use from across the room. It is in the
desktop app: open the main menu and choose **TV Mode**, or go to `nomad://tv`. Press **F** for full screen. On an Android TV
or Google TV it is [an app of its own](#on-an-android-tv).

![TV mode's home screen: a film to resume, a Continue row, and a row of films and videos](/docs/tv-mode/home.webp)

## What it shows

- **Movies and videos**, **Music** and **Reading** come from the Space's Assets and your Notes. Add a file to Assets and it
  appears here.
- **Games and apps** are the drives in the Space's library. A drive can say it is a game in its
  [`index.json`](/docs/api/developers/index.json-manifest/). Under **Add a game** are [Chess](/docs/templates/chess/),
  [Magpies](/docs/templates/magpies/) and [Moonbeam](/docs/templates/moonbeam/).
- **Continue** has what you started. Your place is saved as you go, and only you see it, even in a shared Space.

Songs show the cover kept in the file, and videos a picture from the film. Nothing is looked up online.

MP4, WebM and most MKV films play, and so do MPEG-TS files (`.ts`, `.mts`) and films with Dolby Digital sound. AVI and WMV
files and DTS sound don't: TV mode says so when you open one.

A subtitle file (`.srt` or `.vtt`) with the same name as a film, in the same folder, can be turned on in the player.

## Getting around

Arrow keys and Enter, a TV remote or a game controller all work.

| Do this | Keyboard | Controller |
| --- | --- | --- |
| Go back | Escape or Backspace | B |
| Play or pause | Space | A on the button |
| Search | / | X |
| Speak | V | Y |
| Full screen | F | |

### Your phone as the remote

On a phone linked to your computer or TV, open **My Library → More → Remote**. It has two parts:

- **Remote** moves, selects, plays and changes the volume, and types into the search field.
- **Controller** is a game controller, held sideways. Two phones are two players.

![The phone's Remote screen, with arrows around an OK button, and its Controller screen](/docs/tv-mode/phone-remote.webp)

It works any page that is open in Nomad there, too. To turn it off, open **Settings → Devices** on the computer.

## Speaking to it

Press **V** or the microphone and say what you want, in English: "Play" or "Read me" and a name, "Show my music", "Find" and
a word. While something plays, "Pause the film", "Skip two minutes" and "Next" work too.

Say something looser, such as "something short for the kids", and choose **Ask your AI**. The AI you set up in Nomad picks from what is
in the Space. It gets the names, lengths and folders shown on the cards, never the files, and only when you press the button. If
your AI runs in the cloud, that list goes there.

The first time, Nomad asks to download speech recognition (about 35 MB). It runs on your computer, so what you say stays there.

## Reading aloud

Open a PDF, an e-book, a text file or a Note and Nomad reads it to you, marking each sentence as it goes. Choose between ten voices, change
the speed, or skip back a sentence. A scanned PDF with no text in it can't be read.

![A PDF being read aloud, with the page on the left and the current sentence highlighted on the right](/docs/tv-mode/reading.webp)

The first time, Nomad asks to download the voice (about 141 MB): Supertonic 3, which is free and speaks 31 languages. It runs on
your computer, so your documents stay there.

In the desktop app, Assets and Notes have a **Read aloud** button as well. They share your place with TV mode, so you can
start a book at your desk and go on from the couch.

## On an Android TV

The Nomad app for Android is also an app for Android TV and Google TV. Get the `.apk` from the
[latest release](https://github.com/knownasilya/nomad/releases/latest), put it on the TV (a USB stick and a file manager will do),
and allow your file manager to install apps when the TV asks.

Nomad then shows a QR code and a 12-letter code:

- **With your phone**, if Nomad on it is already linked to your computer: point the camera at the QR code, open the link, and press
  **Link TV**.
- **On your computer**: open **Settings → Devices**, and type the code under **Add a TV**.

![The TV's Link this TV page, with a QR code and a code to type](/docs/tv-mode/link-tv.webp)

Your films, music, books, Notes and games show up after a moment. Files come from your other devices, so keep one of them, or an
[always-on Peer](/docs/api/help/always-on-peer/), running.

A few things are different on a TV:

- It reads aloud with the TV's own voice, so there is nothing to download.
- There is no microphone or Ask your AI yet. Type a search with your phone instead.
- Anyone who can use the TV can open everything in your Spaces. To take a TV off, open **Settings → Devices** on your
  computer and remove it.

Amazon's newest Fire TV sticks run Vega OS, which can't install Android apps. Samsung, LG and Roku TVs can't either.
