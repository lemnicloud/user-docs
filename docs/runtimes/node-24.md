---
title: Node.js 24
description: "Deploy JavaScript and TypeScript apps on angelcloud with Node.js 24. The runtime includes npm and yarn."
---

Node.js 24 is a JavaScript runtime for servers, web apps, and scripts. npm and yarn are included.

## Build and start

The editor starter is `index.js`, started with `node index.js`. For a repository, a typical start command is `node src/index.js`. The example build script is:

```sh
npm install
```

`yarn` is also installed if you prefer it in your own build script. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Starter

```js
const http = require('node:http');

const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello from angelcloud!\n');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Listening on port ${port}`);
});
```

Always bind `0.0.0.0`, not `127.0.0.1`, or Traffic cannot reach the process. Keep credentials in the service's [environment](../services/environment.md). Add a [volume](../storage.md) only if the app needs persistent files.
