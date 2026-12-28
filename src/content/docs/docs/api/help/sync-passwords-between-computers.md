---
title: Sync passwords between your computers
description: Saved passwords, passkeys and the AI's secrets sync between your own computers, sealed with a key only those computers hold.
---

Saved passwords, passkeys and the AI's secrets now follow you to every computer you've linked to
your Vault. Save a password on your laptop and it's ready to fill on your desktop a few seconds
later. Delete one, or tell Nomad never to save for a site, and the other computers do the same.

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
- **Your phone and always-on Peers** carry only the sealed copies. They can't open them.
- **Websites, the AI, Jobs and other programs** still can't read a password, passkey or secret.
  Nothing about that changes.
- **The sealed copies** don't show which sites, usernames or secret names they hold.

## Removing a computer

When you remove a computer in **Settings → Devices**, your other computers make a new key and seal
everything again, so the removed computer gets nothing new. What it already had stays on it, so if
the computer was lost or stolen, change the passwords that matter. Its switch says it was removed.

## When two computers change the same thing

The newer change wins. If both computers save a different password for the same login at the same
moment, both end up with the same one.

## Not yet

- **The phone.** It will join later, with its own key.
- **Shared Spaces.** Passwords never go to the people you share a Space with.
