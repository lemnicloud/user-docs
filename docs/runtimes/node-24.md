---
title: Node.js 24
description: "Run Node.js 24 apps on angelbase with npm or yarn: build script, start commands, PORT, and the starter HTTP server."
---

Node.js 24 is a JavaScript runtime for servers, web apps, and scripts. npm and yarn are included.

## Build and start

The editor starter is `index.js`, started with `node index.js`. For a repository, a typical start command is `node src/index.js`. The example build script is:

```sh
npm install
```

`yarn` is also installed if you prefer it in your own build script. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The default service port is 3000, and `PORT` is set to it. The starter reads `PORT` and falls back to 3000 if it is unset. The runtime also sets `NODE_REPL_HISTORY` to an empty value, which turns off saved history for a `node` REPL in the [Shell](../services/service-page.md#shell) tab.

## Starter

```js
const http = require('node:http');

const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello from angelbase!\n');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Listening on port ${port}`);
});
```

Always bind `0.0.0.0`, not `127.0.0.1`, or Traffic cannot reach the process. Keep credentials in the service's [environment](../services/environment.md). Add a [volume](../storage.md) only if the app needs persistent files.
