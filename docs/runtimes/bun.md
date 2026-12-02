---
title: Bun
description: "Run JavaScript and TypeScript on angelbase with Bun: starter file, start commands, a working bun build script, and the PORT the server must listen on."
---

Bun runs JavaScript and TypeScript directly, and includes a package manager and a bundler. The runtime tracks current Bun releases; with [Stay Current](../services/scaling.md#automatic-runtime-updates) on, services are rebuilt when it updates.

## Build and start

The editor starter is `index.ts`, started with `bun index.ts`. For a repository, a typical start command is `bun src/index.ts`.

Bun runs TypeScript without a compile step, so `bun install` is often the whole build script. To bundle the app first, give `bun build` an entrypoint and an output directory:

```sh
bun install
bun build ./src/index.ts --outdir dist --target bun
```

Then start it with `bun dist/index.js`. The **Build script** field shows `bun build` without arguments as a placeholder, but that command fails without an entrypoint.

See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The default service port is 3000. The starter binds `0.0.0.0` and reads `PORT`, falling back to 3000 if it is unset. It answers `/` with `Hello from angelbase`.

## Starter

```ts
const server = Bun.serve({
  hostname: "0.0.0.0",
  port: Number(process.env.PORT ?? 3000),

  fetch(req: Request): Response {
    const { pathname } = new URL(req.url);

    if (pathname === "/") {
      return new Response("Hello from angelbase");
    }

    return Response.json(
      { error: "Not Found" },
      { status: 404 },
    );
  },
});

console.log(`Server running at ${server.url}`);
```

Keep the hostname at `0.0.0.0` so Traffic can reach the process. Put credentials in the service's [environment](../services/environment.md), and use [storage](../storage.md) if you need a volume.
