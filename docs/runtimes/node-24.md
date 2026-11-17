---
title: Node.js 24
---

Node.js 24 is a JavaScript runtime for servers, web apps, and scripts. The image is FreeBSD 15.1 with the `node24`, `npm-node24`, and `yarn-node24` packages.

## Build and start

The editor starter is `index.js`, started with `node index.js`. For a repository, a typical start command is `node src/index.js`. The example build script is:

```sh
npm install
```

`yarn` is also installed if you prefer it in your own build script. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The create form suggests port 3000. The starter binds `0.0.0.0` and reads `PORT`, falling back to 3000 if it is unset. The runtime also sets `NODE_REPL_HISTORY` to an empty string so the process does not write a REPL history file.

| Variable | Value |
| --- | --- |
| `NODE_REPL_HISTORY` | empty |
| `PORT` | Set from the service port |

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

Always bind `0.0.0.0`, not `127.0.0.1`, or Traffic cannot reach the process. Keep credentials in [secrets](../secrets.md). Add a [volume](../storage.md) only if the app needs persistent files.
