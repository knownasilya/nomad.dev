---
title: Move to a new computer
description: Let a new computer take over from your old one, with your Spaces, drives, passwords, passkeys, secrets and settings, then retire the old one.
---

Replacing a computer? Your new one can **take over** from the old one. It copies every Space and
drive, gets the old computer's saved passwords, passkeys, secrets, site permissions and settings,
moves its Jobs, and then retires it, so only the new computer can change your things.

Both computers need to be on and running Nomad at the same time. There's no export file: a file
would carry your old computer's keys, and if the old computer ever wrote again, your drives would
split into two versions that can't be put back together.

## 1. Link the new computer

1. On the old computer, open **Settings → Devices** and choose **Create invite code**.
2. On the new computer, open **Settings → Devices**, paste the code under **Join from another
   device** and choose **Join**.
3. Approve the request on the old computer.

Your Vault (Notes, Reader, Jobs and the list of your Spaces) now syncs to the new computer, as
it does for any device.

## 2. Take over

On the new computer, under **Move to this computer**, choose **Take over from** your old computer.

![The new computer's Settings → Devices: Taking over from Old Laptop, with the drives listed, edit rights given, every drive copied and the passwords, secret and settings brought in, and the Retire button asking to confirm](/docs/move-computer/new-computer.webp)

The new computer then:

- **Lists everything the old one has.** The old computer writes down every Space, shared Space,
  Persona and drive it keeps.
- **Asks to edit every drive the old one edits.** The old computer allows each one by itself,
  because the new one is your own device. Nothing is copied with the old computer's keys: each
  computer edits with its own.
- **Copies all of it**, file by file, so nothing is left only on the old computer. The bar shows how
  far it is.

## 3. Hand over what stays on a computer

Site permissions and settings never sync through your Vault. They stay on the computer that saved
them. Saved passwords, passkeys and the AI's secrets already
[sync between your computers](/docs/api/help/sync-passwords-between-computers/), sealed, once the
new one is linked, and the hand over brings them too if that sync is off. To bring it all along,
open **Settings → Devices** on the old computer and choose **Hand over**.

![The old computer's Settings → Devices: New Desktop is taking over from this computer, with a Hand over button](/docs/move-computer/old-computer.webp)

They're sealed with a key only the new computer holds while its Nomad is open, sent through your
Vault, opened on the new computer and locked again in its own keychain. Then the sealed copy is
deleted. Nothing on the old computer is deleted. If you'd rather start fresh, choose **Retire
without them** on the new computer.

## 4. Retire the old computer

When everything is copied and handed over, **Retire** turns on. Retiring:

- takes the old computer's keys off your Vault and every drive, so it can no longer change them;
- moves the Jobs that ran on the old computer to the new one;
- makes the old computer's Personal Space this computer's Personal Space. Nomad asks you to
  restart to finish.

Keep the old computer on, with Nomad open, until Settings says its keys are off every drive: each
drive has to hear from it once more to let it go.

## 5. Erase the old computer

The old computer still has copies of what it had. When it shows **This computer was retired**, you
can choose **Erase Nomad's data on this computer**. Nomad restarts and deletes everything in its
data folder: drives, passwords, passkeys, secrets, history and settings. It can't be undone.

![The retired computer's card, asking to confirm Erase and restart](/docs/move-computer/retired.webp)

## What doesn't move

- **History, open tabs and downloads.** Browsing history stays on the old computer.
- **Old single-writer drives** you made before Nomad's drives became collaborative can only be
  edited by the computer that made them. They're copied and stay readable, but read-only on the new
  computer. Fork one to edit it there.
- **Linux machines** and their disks, and files you shared with a site through the file picker.

If the old computer is gone (lost or broken), there's nothing to take over from. Your Vault and
drives are still on your other devices; add the new computer as a device and ask to edit the drives
you need.
