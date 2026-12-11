---
title: Webterm
---

Webterm is a web-based terminal environment that ships with Nomad. It is superficially similar to the Unix "bash" terminal, but designed specifically for the browser and Hyperdrive environment.

![](/img/webterm.png)

## Basic usage

To open the terminal, press `Ctrl` + `` ` `` (the Control key, on a Mac too), or choose **Developer → Toggle
Terminal** in the app menu. On a page of a drive you can edit, pressing `~` opens it too, as long as you
aren't typing in a field. The terminal opens under the page and starts in that page's drive. Press the same
keys again to close it.

The terminal uses a command syntax that's similar to "bash" in Unix.

```text
command [-s|--switch {param}] {param1} {param2}
```

You can run several commands on one line with `;` (or `&&`, to stop when one fails) and write a command's
output to a file with `>` or `>>`. There is no piping or sub-invocations. All commands translate to JavaScript functions which can be created using the [nomad.terminal API](/docs/api/apis/nomad.terminal).

The command line takes several lines too. `Shift` + `Enter` adds a line, a line that ends with `\` carries
on to the next one when you press `Enter`, and a paste keeps its lines. `Enter` runs it all like a small
script: one command a line, in order, as if each line ended with `;`. A newline inside quotes stays in the
word, so `write notes.md "first line` (`Shift` + `Enter`) `second line"` writes two lines. After `ai` or `?`,
everything you typed or pasted is the question. `↑` and `↓` move between the lines, and reach your history
from the first and the last one.

## Builtin commands

You can type `help` at any time to see a full list of available commands. Here are some of the useful builtins:

* **go**. Navigate the terminal and the attached page to the given path or URL.
* **cd**. Navigate the terminal to the given path or URL.
* Filesystem
  * **ls**. List the files in a given location.
  * **pwd**. Get the current terminal location.
  * **mv**. Move a file or folder.
  * **cp**. Copy a file or folder.
  * **mkdir**. Create a folder.
  * **rm**. Delete a file or folder.
  * **meta**. View or edit the metadata of a file.
  * **cat**. View the contents of a file.
  * **edit**. Edit a file.
* Command Management
  * **term ls**. List installed command pages.
  * **term install**. Install a new command page.

## Linux commands (experimental)

Nomad's desktop app can run real Linux programs in the terminal. It is off by default: turn on
**Run Linux programs inside Nomad** in **Settings → Experimental**. That downloads about 20 MB, a
small Alpine Linux that runs inside Nomad as WebAssembly (it is [unkernel](https://docs.unkernel.dev/)).

Then put `linux` before a command:

```bash
linux ls -la
linux wc -l *.md | sort -n
linux sort -t, -k2 -n data/prices.csv > data/sorted.csv
```

- The whole line goes to the Linux shell, so pipes, `&&`, `;` and `>` work as they do there.
- The drive you are in is the program's folder, and the only thing on your computer it can see. A
  drive you can't edit is read-only there too. Your private drive can't be opened in it.
- It has no internet until you turn on **Let it use the internet** in the same settings. With that
  on, `linux sudo apk add python3` installs a program, and it stays installed. It reaches public
  sites only, never your computer or home network. A program can send out what it can read in the
  drive, so leave the internet off for drives you keep private.
- Your AI can run Linux commands too: from the terminal with `?`, the AI sidebar, the @Assistant in
  a Space's chat, your phone's AI panel (on your computer's machine), and other programs on your
  computer that use Nomad's AI tools. Each command waits for your yes with the line shown. In a
  sidebar or phone chat the prompt also offers to allow commands like this one for the rest of the
  chat (the same programs, and the subcommand or script where there is one: `git status`,
  `npm run build`, `python3 gen.py`, in the same drive), or every Linux command. A line that runs
  other commands from inside it (`$(…)`, `xargs`, `sh -c`) or writes a file with `>` always asks.
  The terminal's own AI does the same for the commands that change your drive: **Allow `rm` for
  this chat** (or `a`) runs this one and the next `rm`s without asking. A drive it works in is
  read-only unless you let it change files there. If the machine can use the internet and the chat
  has read your private data, every command asks, since a program could send that data anywhere.
  See [`runLinux`](/docs/api/apis/nomad.ai/#tools-for-the-users-own-assistant).
- Programs that draw a full screen (`vim`, `top`) don't work, and heavy computing is much slower
  than on the computer itself. A command stops after 10 minutes.
- **Reset** in Settings removes what you installed inside it. Your drives are not touched.

## Environment variables

Webterm supports environment variables in its command invocations. These are words prefixed by a '$' dollar sign.

```text
echo $cwd
```

To view and modify the environment variables, use the `env` command. By default, Webterm defines the following environment vars:

* `$@` The URL of the current page which Webterm is attached to.
* `$cwd` The URL of the current location which Webterm is working in.

## Creating and installing new commands

You can manage your installed Webterm commands by using the `term` command. Commands are provided by web pages which use the [nomad.terminal API](/docs/api/apis/nomad.terminal) to register commands.

You can invoke commands two ways: while visiting the page using the `@` syntax, or by installing the page using `term install`.

Consider an example page at `https://example.com/term.html` which has the following code:

```html
<script>
nomad.terminal.registerCommand({
  name: 'alert',
  help: 'Display an alert box',
  usage: 'alert {message}',
  async handle (opts = {}, message = '') {
    alert(message)
  }
})
</script>
```

The simple way to invoke the command would be to visit `https://example.com/term.html`, open webterm, and type

```text
@alert "Hello world!"
```

If you want to be able to invoke the command from anywhere, you could install the command like so:

```text
term install example https://example.com/term.html
```

This would install the page's commands under the "example" namespace. You could then invoke alert() from anywhere by typing:

```text
example alert "Hello world!"
```

If you invoke a command using the `@` syntax, it will run the command within the page as its being visited. If you install the command, then calling it will cause the page to be opened in an invisible window and executed.
