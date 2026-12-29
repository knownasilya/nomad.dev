---
title: Sync passwords between your computers
description: Saved passwords, passkeys and the AI's secrets sync between your own computers, sealed with a key only those computers hold.
---

Saved passwords, passkeys and the AI's secrets now follow you to every computer you've linked to
your Vault, and your passwords are on your phone too. Save a password on your laptop and it's ready to fill on your desktop a few seconds
later. Change one's site, username or password in **My Library → Passwords** (the pen on its
card), delete one, or tell Nomad never to save for a site, and the other computers do the same.

![My Library → Passwords with the switch Sync passwords, passkeys and secrets with my other computers turned on](/docs/sealed-sync/passwords.webp)

## Turning it on or off

It's on by default. The switch is on **My Library → Passwords**, **Passkeys** and **Secrets**:
**Sync passwords, passkeys and secrets with my other computers**. The line under it says how it's
going: how many of your computers share them, or that it's waiting for one of them to come online.

A computer that hasn't been linked yet syncs once you link it in **Settings → Devices**.

## Who can read them

Your Vault isn't encrypted, so these never go into it as they are. Each one is **sealed** with a key
that only your computers hold, each locked in its own keychain:

- **Your computers** open them and keep them in their keychain, as before.
- **Your phone** gets a key for passwords only and keeps them (below), sealed with a key in its own
  keystore. It can't open your passkeys or secrets.
- **Always-on Peers** carry only the sealed copies. They can't open them.
- **Websites, the AI, Jobs and other programs** still can't read a password, passkey or secret.
  Nothing about that changes.
- **The sealed copies** don't show which sites, usernames or secret names they hold.

## On your phone

Your saved passwords are on your phone too, in **My Library → More → Passwords**. Tap one to copy
the password or username, show it, or delete it from all your devices. Showing or copying a
password asks for your phone's lock first, the same way you unlock the phone. A copied password is
cleared from the clipboard after a minute, and the Passwords screen stays out of screenshots, screen
recordings and the recent apps view.

![The phone's Passwords screen with Keep my passwords on this phone turned on and four saved passwords](/docs/sealed-sync/phone-passwords.webp)

The phone keeps them sealed with a key in Android's keystore. To take them off the phone, turn off
**Keep my passwords on this phone**: the copy there and its key are deleted, and your computers stop
sending it anything. Unlinking the phone deletes it too. If the phone is lost, remove it in
**Settings → Devices** instead, so your computers make a new key. New passwords are still saved on your computers, and the phone
can't fill them in web pages yet.

## Removing a device

When you remove a computer or phone in **Settings → Devices**, your other computers make a new key
and seal everything again, so the removed device gets nothing new. What it already had stays on it,
so if it was lost or stolen, change the passwords that matter. A removed computer's switch says it
was removed.

## When two computers change the same thing

The newer change wins. If both computers save a different password for the same login at the same
moment, both end up with the same one.

## Not yet

- **Passkeys and secrets on the phone.** They stay on your computers.
- **Saving and filling passwords on the phone.**
- **Shared Spaces.** Passwords never go to the people you share a Space with.
