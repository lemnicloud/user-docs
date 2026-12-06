---
title: None runtime
description: "Run a static FreeBSD binary or a shell script on angelbase with the None runtime: bundled tools, cross-compiling, downloading a release such as Caddy at build time, and shell workers."
sidebar_label: None
---

**None** is a minimal FreeBSD environment with no compiler or interpreter. Use it when you already have a statically linked binary, or a start script that does not need a language runtime.

If you are writing Go, Node.js, PHP, Python, or Bun, pick that runtime instead.

You still get a shell and the usual FreeBSD tools, including `/bin/sh`, `fetch`, `curl`, `wget`, `tar`, `jq`, `socat`, `sqlite3`, `git`, and `rsync`. These examples only use tools that are already there.

## Build and start

There is no example build script. A typical start command is `./start.sh`. The editor starter is `start.sh`, started with `sh start.sh`.

Put a binary or script in a Git repository, or keep a short script in the [source editor](../services/source-editor.md) and download anything large in the [build script](../services/build-and-run.md). Make it executable if you start it with `./name`, and set the start command to match. The start command must stay in the foreground.

The editor holds a single file of up to 512 KB, so a binary almost always belongs in Git or in the build script.

## Port and environment

The default service port is 3000, and `PORT` is set to it if you leave a port on the service. If your process is an HTTP server, bind `0.0.0.0` and read `PORT`.

A process that listens on no port, like the bundled starter (only a loop that prints a line), must be created as a worker: turn **Public HTTP** off in the Traffic step, or pass `--type worker` with abcli. Created as a web service, it never becomes ready.

None doesn't support [On-demand](../services/scaling.md#on-demand), so its services always run the cells you set.

The runtime sets no extra environment variables. Put credentials in the service's [environment](../services/environment.md), and use [storage](../storage.md) if files need to persist.

## Starter

```sh
#!/bin/sh

while true; do
    echo "Hello from angelbase!"
    sleep 600
done
```

## A binary you built elsewhere

Cross-compile a static FreeBSD amd64 binary on your machine, put it in the repository or download it during the build, and start it. For Go:

```sh
GOOS=freebsd GOARCH=amd64 CGO_ENABLED=0 go build -o app .
```

Rust and Zig can do the same, with target `x86_64-unknown-freebsd` or `x86_64-freebsd`.

Commit `app`, make it executable, and set the start command to `./app`. If the binary is an HTTP server, have it listen on `0.0.0.0` and `$PORT`.

## Download a release at build time

If a project publishes a FreeBSD amd64 binary, you can fetch it in the build script instead of committing it. Pin a release. This example installs [Caddy](https://github.com/caddyserver/caddy/releases) 2.11.9 (the `caddy_*_freebsd_amd64.tar.gz` asset):

```sh
set -e
VERSION=2.11.9
curl -fsSL "https://github.com/caddyserver/caddy/releases/download/v${VERSION}/caddy_${VERSION}_freebsd_amd64.tar.gz" \
  | tar -xzf - caddy
chmod +x caddy
```

Start command for a static file server:

```sh
./caddy file-server --listen "0.0.0.0:${PORT}" --root public
```

For a reverse proxy, put a `Caddyfile` in the repository and start with `./caddy run --config Caddyfile`. Have it listen on `$PORT`.

The same download pattern works for other projects that ship a FreeBSD amd64 build, such as Hugo (`hugo_*_freebsd-amd64.tar.gz`) or Gitea (`gitea-*-freebsd-amd64`). Check the release assets; not every project offers FreeBSD. Official PocketBase releases do not. Use the [PocketBase](../applications/pocketbase.md) application instead.

Use `$ANGEL_BUILD_CACHE` if you want to keep the downloaded file between builds.

## A small shell worker

With Public HTTP off, a start script can be a loop that uses the tools already on the system. This one hits a URL every minute:

```sh
#!/bin/sh
: "${CHECK_URL:?set CHECK_URL}"
while true; do
    if curl -fsS -o /dev/null "$CHECK_URL"; then
        echo "ok"
    else
        echo "down"
    fi
    sleep 60
done
```

`jq` is useful if the response is JSON. Keep the process in the foreground; don't daemonize it.

## Serve a static site

Put the site in a `public` directory in the repository, download Caddy in the build script as above, and use the same start command. Caddy listens on `$PORT`, so keep the service port as it is.

If you generate the site during the build, for example with a pinned Hugo FreeBSD amd64 tarball, write the output into `public` and have Caddy serve that directory at run time.
