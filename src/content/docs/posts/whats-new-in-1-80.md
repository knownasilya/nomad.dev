---
categories:
  - Announcements
  - Releases
date: "2026-12-22"
description: A new computer can take over from your old one. It copies every Space and drive, brings over your saved passwords, passkeys, secrets, site permissions and settings, moves your Jobs, and then retires the old computer so only the new one changes your things.
title: "Nomad 1.80: move to a new computer"
---

Everything below is in [Nomad 1.80](https://github.com/knownasilya/nomad/releases/tag/v1.80.0). Your app updates itself, or you can download it from the release page.

## Move to a new computer

Replacing a computer? Your new one can now **take over** from the old one. Link it as a device the usual way (an invite code from **Settings → Devices**), and the new computer's Settings offers **Move to this computer**, with a **Take over from** button for each of your other computers that is online.

<img src="/posts/whats-new-in-1-80/take-over.webp" width="630" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Settings → Devices on the new computer: under Move to this computer, Old MacBook is connected, with a Take over from Old MacBook button." />

From there the new computer:

- **Lists everything the old one has**: every Space, shared Space, Persona and drive.
- **Asks to edit every drive the old one edits.** The old computer allows each one by itself, because the new one is your own device. Each computer edits with its own keys; the old computer's keys are never copied.
- **Copies all of it**, so nothing is left only on the old computer. Each drive shows where it is, and a bar shows how far the whole move has come.

<img src="/posts/whats-new-in-1-80/copying.webp" width="420" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Taking over from Old MacBook: Old MacBook listed 9 drives, edit rights for 5 of 7, 4 of 9 drives copied at 58 percent, and passwords, passkeys, secrets and settings still to come. Below, each drive with its state: Copied, Copying, Waiting to edit, or Read-only here for an older drive, and a Retire Old MacBook button that turns on when everything is done." />

## Your passwords and settings come along

Saved passwords, passkeys, the AI's secrets, site permissions and settings never sync through your Vault: they stay in the keychain of the computer that saved them. To bring them along, choose **Hand over** on the old computer. They're sealed with a key only the new computer holds while its Nomad is open, sent through your Vault, and locked again in the new computer's keychain. Nothing on the old computer is deleted. If you'd rather start fresh, **Retire without them** skips this step.

<img src="/posts/whats-new-in-1-80/hand-over.webp" width="630" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The old computer's Settings → Devices: Studio iMac is taking over from this computer. Its drives are listed for Studio iMac, a Hand over button sends passwords, passkeys, secrets and settings sealed so only Studio iMac can open them, and next Studio iMac retires this computer." />

## Retire the old computer

When everything is copied and handed over, **Retire** turns on. It takes the old computer's keys off your Vault and every drive, so it can no longer change them, moves the Jobs that ran there to the new computer, and makes the old computer's Personal Space this one's. Keep the old computer open until Settings says it's done; each drive has to hear from it once more to let it go.

Afterwards the old computer says **This computer was retired**, and offers to **erase Nomad's data** on it: drives, passwords, passkeys, secrets, history and settings, all deleted on the next start.

Browsing history, open tabs, downloads and Linux machines stay where they were. Old single-writer drives from before Nomad's drives became collaborative are copied but stay read-only on the new computer; fork one to edit it there.

The help page [Move to a new computer](/docs/api/help/move-to-a-new-computer/) walks through every step.
