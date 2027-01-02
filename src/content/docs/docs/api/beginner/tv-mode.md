---
title: TV Mode
description: Play your films, music, books and games from the couch, speak to Nomad, and have a PDF read aloud.
---

TV mode shows the films, music, books and games in a Space on a screen you can use from across the room. It is in the
desktop app: open the main menu and choose **TV Mode**, or go to `nomad://tv`. Press **F** for full screen.

![TV mode's home screen: a film to resume, a Continue row, and a row of films and videos](/docs/tv-mode/home.webp)

## What it shows

- **Movies and videos**, **Music** and **Reading** come from the Space's Assets and your Notes. Add a file to Assets and it
  appears here.
- **Games and apps** are the drives in the Space's library. A drive can say it is a game in its
  [`index.json`](/docs/api/developers/index.json-manifest/). Under **Add a game** are [Chess](/docs/templates/chess/),
  [Magpies](/docs/templates/magpies/) and [Moonbeam](/docs/templates/moonbeam/).
- **Continue** has what you started. Your place is saved as you go, and only you see it, even in a shared Space.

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

## Speaking to it

Press **V** or the microphone and say what you want, in English: "Play" or "Read me" and a name, "Show my music", "Find" and
a word. While something plays, "Pause the film", "Skip two minutes" and "Next" work too.

The first time, Nomad asks to download speech recognition (about 35 MB). It runs on your computer, so what you say stays there.

## Reading aloud

Open a PDF, an e-book, a text file or a Note and Nomad reads it to you, marking each sentence as it goes. Choose between ten voices, change
the speed, or skip back a sentence. A scanned PDF with no text in it can't be read.

![A PDF being read aloud, with the page on the left and the current sentence highlighted on the right](/docs/tv-mode/reading.webp)

The first time, Nomad asks to download the voice (about 141 MB): Supertonic 3, which is free and speaks 31 languages. It runs on
your computer, so your documents stay there.
