---
title: None
---

**None** is a minimal FreeBSD 15.1 environment with no language toolchain and no setup packages. Use it when you already have a statically linked binary, or a start script that does not need a compiler or interpreter from the catalog.

If you are writing Go, Node.js, PHP, Python, or Bun, pick that runtime instead.

## Build and start

There is no example build script, and the create form does not prefill one. A typical start command is `./start.sh`. The editor starter is `start.sh`, started with `sh start.sh`.

Put the binary or script in the repository or editor, make it executable if you start it with `./start.sh`, and set the start command to match. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The create form still suggests port 3000 and will set `PORT` if you leave a port on the service. The bundled starter does not listen on a port; it is only a loop that prints a line. If your binary is an HTTP server, bind `0.0.0.0` and read `PORT`.

The runtime sets no extra environment variables.

## Starter

```sh
#!/bin/sh

while true; do
    echo "Hello from angelcloud!"
    sleep 600
done
```

Replace this with your own process. Use [secrets](../secrets.md) for credentials and [storage](../storage.md) if files need to persist.
