---
title: nomad.terminal
description: This API manages Webterm page commands
slug: docs/api/apis/nomad.terminal
---

### nomad.terminal.registerCommand(command)

Register a Webterm page command. See the [Webterm documentation on page commands](/docs/api/advanced/webterm/#creating-and-installing-new-commands).

* **command** Object
  * **handle** Function. The command's handling function. May be async. Accepts a single `opts` object as the first argument and then any number of positional arguments after.
  * **name** String. The name of the command.
  * **help** String. An optional help description of the command.
  * **usage** String. An optional usage description of the command.
* Returns **Void**

```javascript
nomad.terminal.registerCommand({
  name: 'alert',
  help: 'Display an alert box',
  usage: 'alert {message}',
  async handle (opts = {}, message = '') {
    alert(message)
  }
})
// @alert "Hello World"
```

### nomad.terminal.unregisterCommand(commandName)

Unregisters a Webterm page command.

* **commandName** String. The name of the command to unregister.
* Returns **Void**.

```javascript
nomad.terminal.unregisterCommand('alert')
```

### nomad.terminal.getCommands()

The commands this page registered, as copies (`{ name, help, usage, options, handle }`).

* Returns **Array&lt;Object&gt;**.

```javascript
nomad.terminal.getCommands().map(c => c.name) // ['alert']
```
