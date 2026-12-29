---
categories:
  - Announcements
  - Releases
date: "2026-12-29"
description: Saved passwords show up under sign-in fields, the save prompt waits until you're signed in, and you can edit a saved password's site, username or password.
title: "Nomad 1.86: Better saved passwords"
---

Everything below is in [Nomad 1.86.0](https://github.com/knownasilya/nomad/releases/tag/v1.86.0). Your app updates itself, or you can download it from the release page.

## Your saved logins under the sign-in field

Click in a site's email, username or password field and Nomad lists the logins you saved for that site right under it. Pick one to fill it in, or use the arrow keys and Enter. Typing in the username field narrows the list, and Escape closes it. The list shows usernames only, and it's drawn by Nomad, not the page, so the site can't read it.

<img src="/posts/whats-new-in-1-86/login-list.webp" width="450" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A sign-in form with the Email field focused and a list under it of two saved logins, ilya@example.com and team@acme.test, above a Manage Passwords link." />

**Fill Password** in the password field's right-click menu works again. On a Mac with Touch ID it used to give up if you took more than a few seconds to touch the sensor.

## Edit a saved password

In **My Library → Passwords**, the pen on a saved login opens it for editing: change the site it's for, the username or the password. Leave the password empty to keep the one you have. If you move a login to another site, Nomad tells you where it will offer it from now on, and the change syncs to your other computers and your phone.

<img src="/posts/whats-new-in-1-86/edit-password.webp" width="872" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A saved login open for editing in My Library's Passwords page, with Site changed to gitlab.com and a note that Nomad will offer this password on gitlab.com instead of github.com." />

## Fixes

- **Save password waits until you're signed in.** The prompt used to pop up while you were still signing in, for instance when you clicked a site's Show password button, and could get in the way of the sign-in. Now Nomad asks only once the sign-in went through and the page moved on. A wrong password, which leaves you on the sign-in form, doesn't ask.
- **Keychain trouble on the Mac.** When the Mac's keychain won't give Nomad its key (say you clicked Deny on its prompt), saving, showing and syncing passwords stopped with an error until a restart. Now the Passwords, Passkeys and Secrets pages say what happened: quit and reopen Nomad, and choose Always Allow when the Mac asks. Macs without a Touch ID sensor no longer show the Touch ID setting.
