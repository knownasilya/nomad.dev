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

## WebAssembly programs

`wasm` runs a command-line program built for WebAssembly with WASI (`wasm32-wasi`, preview 1), the
kind Rust, C, Go, Zig and others build. Keep the `.wasm` file in a drive and run it from any folder:

```bash
wasm ./bin/convert.wasm data.csv out.json
./bin/convert.wasm data.csv out.json      # the same
```

![The drive terminal runs ./bin/tool.wasm upper notes.txt out/NOTES.txt, which writes out/NOTES.txt; cat shows it in capitals; a second program ends with exit code 3](/docs/webterm/wasm-light.webp)

- The folder you are in is the program's `/`. It reads and writes files there, and when it ends,
  what it wrote, made or removed is saved to the drive. `versions` shows the change and `restore`
  puts a file back. Nomad's own records in the drive (`/.data`) are left out.
- Its arguments are passed as you typed them, so its own flags work (`./tool.wasm --help`).
- It has no network and sees nothing else on your computer. It runs in the page, in a worker, and
  `Ctrl` + `C` stops it; a stopped program keeps none of its changes.
- The folder is loaded into memory first, so it can hold up to 2,000 files and 64 MB.
- Output that goes to stderr is tinted. A program that exits with a code other than 0 shows it.
- Your AI can run one from the terminal with `?` too, after your yes. **Allow for this chat** lets
  it run the same program again without asking.

Code your AI runs (and a Job's `job.js`) can load a `.wasm` from a drive too: see
[WebAssembly](/docs/api/developers/webassembly/#in-ai-code-and-jobs).

## HTTP requests

`http` sends one request and shows the answer. It is written like [HTTPie](https://httpie.io/docs/cli):

```bash
http api.github.com/repos/knownasilya/nomad
http POST api.example.com/notes title=Frost tags:='["garden"]' Accept:application/json
http api.example.com/search q==garlic -h
http api.github.com/user --secret GITHUB_TOKEN
```

![http api.github.com/user with --secret GITHUB_TOKEN shows the status line, headers and a colored JSON body, where the token shows as [secret GITHUB_TOKEN]; then an --offline POST shows the request it would send](/docs/webterm/http-light.webp)

After the address, each item says what it adds:

| Item | Adds |
|---|---|
| `Name:value` | a header |
| `field=value` | a JSON string field (a form field with `--form`) |
| `field:=json` | a raw JSON value: `count:=3`, `done:=true`, `tags:='["a","b"]'` |
| `param==value` | a query string parameter |

With fields the method is `POST`, else `GET`; name another before the address (`http PUT …`). An
address without a scheme is `https://`, unlike HTTPie, so a secret never goes out unencrypted by
accident. `:3000/path` is short for `localhost:3000/path`.

| Option | |
|---|---|
| `--secret NAME`, `-s NAME` | add a saved secret (repeat it, or `-s A,B`) |
| `--form`, `-f` | send the fields as a form instead of JSON |
| `--raw TEXT` | send this text as the body |
| `--headers`, `-h` / `--body`, `-b` | show only the response's headers, or only its body |
| `--verbose`, `-v` | show the request too |
| `--print WHAT`, `-p WHAT` | `H` request headers, `B` request body, `h` response headers, `b` response body |
| `--offline` | show the request without sending it |

`> file` saves only the body, as HTTPie does when its output isn't a terminal.

### Secrets

`--secret NAME` uses one of the secrets you keep in **My Library → Secrets**. Nomad adds its value
where you set it to go (a header such as `Authorization: Bearer …`, the query string, a body field,
or the whole URL for a webhook), and only to the hosts you listed for it. The value never reaches
the terminal page: Nomad sends the request itself and takes every secret's value back out of the
answer, which shows `[secret NAME]` instead. Requests to your own computer are refused, and a
private address on your network needs a secret for that host.

Your AI can run `http` from the terminal too, and it asks you every time, with the line shown.
For its own requests it uses `httpRequest`, which follows the same rules.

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
  computer that use Nomad's AI tools. A line that only reads (`ls`, `cat`, `grep`, `find`, `wc`,
  `git status`, `git log`, `git diff` and the like, with no `>` into a file) runs at once, with the
  drive read-only: it can't change anything or reach the internet. Any other command waits for
  your yes with the line shown, unless the AI sidebar or phone chat is in
  [auto mode](/docs/api/apis/nomad.ai/#auto-mode) and the machine has no internet. In a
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

### The machine's size

It starts with 1 GB of memory, one processor and a 4 GB disk. Under **Size** in the same settings
you can give it more:

| | Choices | Notes |
| --- | --- | --- |
| Memory | 512 MB to 4 GB | Up to half of your computer's memory. Compilers, builds and big data need more. |
| Processors | 1 to 16 | Up to your computer's own. Helps programs that do several things at once (`make -j`); each one is slower than your computer's. |
| Disk | 4 to 128 GB | Where installed programs go. It takes only the space it fills, and it can grow but not shrink. **Reset** empties it and keeps the size. |

A new size takes a restart. The machine restarts at once if nothing is running in it, otherwise
before the next command once the running ones end, and what you installed stays.

Your AI can ask for more when it needs it. When a command runs out of memory or disk space, or
before work that plainly needs more (a large build, a big download), it asks with the sizes it
wants and why, and the machine grows only if you say yes. Every request asks; none is kept for the
chat. See [`growLinuxMachine`](/docs/api/apis/nomad.ai/#tools-for-the-users-own-assistant).

![Settings → Experimental in light and dark: the Linux machine's Size section with Memory 2 GB, Processors 4 and Disk 16 GB, above its Running status](/docs/webterm/linux-size.webp)

![The prompt in light and dark: the AI assistant wants to make your Linux machine bigger, memory 1 GB to 2 GB and disk 4 GB to 16 GB, with its reason](/docs/webterm/linux-grow-prompt.webp)

While the machine runs, **Usage** in the same settings graphs what it uses, read inside the
machine every 2 seconds: its processors and memory over the last 3 minutes, each processor's share
right now, and how full its disk is. It helps you tell whether a slow or failing command needs a
bigger size. The graphs empty when the machine stops.

![Settings → Experimental in light and dark: the Linux machine's Usage graphs, processors busy then idle over the last 3 minutes, memory climbing to a 714 MB peak of 1.9 GB, and the disk 11% full](/docs/webterm/linux-usage.webp)

### Docker and Compose

`docker` and `docker compose` work in the Linux machine, with no Docker daemon. They are
[unoci](https://github.com/taeold/unoci): each container runs as its own small Linux VM beside the
machine, on your computer.

```bash
linux docker compose up -d
linux docker compose ps
linux wget -qO- http://host.docker.internal:8080
linux docker compose logs web
linux docker compose down
```

- Put a `compose.yaml` (or `docker-compose.yml`) in your drive and run `docker compose` from its
  folder or any folder under it.
- Containers see a **copy** of the project folder, made when you run a `docker` command. A bind
  mount such as `./site:/usr/share/nginx/html` shows your files as they were at the last `docker`
  command: run one (`docker compose ps` is enough) to bring it up to date. A folder over 200 MB, or
  `/` and system folders, can't be used.
- A port a container publishes never takes one of your computer's own ports, so it can't get in the
  way of a server you run yourself. `8080:80` is `host.docker.internal:8080` inside the machine, and
  a free port on your computer (only reachable from it), shown in `docker ps` and listed with a link
  in **Settings → Experimental**.
- Pulling an image needs **Let it use the internet**, and so does a container that reaches out.
  Like the machine, containers reach public sites only. Images must be built for linux/arm64 (most
  official images are).
- `docker run`, `exec`, `logs`, `ps`, `images`, `pull`, `stop`, `rm` and `cp` work. `docker build`,
  `push` and `login` don't yet.
- Containers keep running after the command, as `up -d` means. `docker compose down` stops them,
  and so do **Stop containers** in **Settings → Experimental**, turning the machine off, and quitting
  Nomad. Their images count toward the machine's disk use there.
- Your AI can run `docker` like any other Linux command, and asks first.
- Each machine has its own containers, images and ports (see below).

### Several machines

You can have up to eight Linux machines, each with its own name, disk, size and internet switch.
What you install in one stays in that one, so a `build` machine with compilers and a `sandbox`
with no internet don't get in each other's way. The first one is called `main`.

- **New machine** in **Settings → Experimental** makes one: a name (one word: letters, digits, `-`
  and `_`), its memory, processors, disk and whether it may use the internet. Open a machine there
  to change its size or internet, see its usage and ports, **Rename** it, **Make default**,
  **Reset** it or **Delete** it (with everything installed in it). `main` can be reset but not
  deleted.
- `linux` runs on the default machine. `linux @build make` runs that one line on `build`, and
  `linux @build` alone switches the terminal to `build` until you close it. `linux` alone lists the
  machines.
- Each Space can pick its own: **My Library → Space** has a **Linux machine** card. The terminal and
  your AI in that Space use it when they don't name another. So the order is: the machine a line
  names, then the Space's, then the default.
- Your AI sees the machines and can name one (`runLinux` and `growLinuxMachine` take `machine`).
  When there is more than one, every prompt says which machine it would use, and "commands like
  this" holds for that machine only. The AI can't make, rename or delete machines.
- Running machines share half of your computer's memory. When one starts and there isn't room,
  Nomad stops the machines that have been idle longest; if the others are busy, it says which.

![Settings → Experimental in light and dark: three Linux machines, main (the default), build (running, two containers, with its size, usage graphs and port) and sandbox, each with its own size and internet](/docs/webterm/linux-machines.webp)

![The New machine form in light and dark: the name build, 2 GB of memory, 4 processors, a 16 GB disk and the internet on](/docs/webterm/linux-new-machine.webp)

![My Library → Space in light and dark: the Linux machine card, set to build for this Space, with a link to the machines in Settings](/docs/webterm/linux-space-machine.webp)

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
