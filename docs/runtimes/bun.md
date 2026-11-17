---
title: Bun
---

Bun is an all-in-one toolkit for JavaScript and TypeScript apps. The image is FreeBSD 15.1. When it is built, the setup script downloads `bun-freebsd-x64` from the latest GitHub release and installs `/usr/local/bin/bun`; `bunx` is a symlink to `bun`. The catalog does not pin a Bun version.

## Build and start

The editor starter is `index.ts`, started with `bun index.ts`. For a repository, a typical start command is `bun src/index.ts`. The example build script is:

```sh
bun install
bun build
```

See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The create form suggests port 3000. The starter binds `0.0.0.0` and reads `PORT`, falling back to 3000 if it is unset.

## Starter

```ts
const server = Bun.serve({
  hostname: "0.0.0.0",
  port: Number(process.env.PORT ?? 3000),

  fetch(req: Request): Response {
    const { pathname } = new URL(req.url);

    if (pathname === "/") {
      return new Response("Hello from angelcloud");
    }

    return Response.json(
      { error: "Not Found" },
      { status: 404 },
    );
  },
});

console.log(`Server running at ${server.url}`);
```

Keep the hostname at `0.0.0.0` so Traffic can reach the process. Use [secrets](../secrets.md) for credentials, and [storage](../storage.md) if you need a volume.
